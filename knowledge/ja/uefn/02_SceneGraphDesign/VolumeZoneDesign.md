# 範囲検知（Volume / ゾーン）の設計

> 要約: ゾーンに入ってもイベントが来ない、誰が入ったのか分からない、という場合の、プレイヤーの出入りの取り方をまとめました。
> 対象: UEFN v44.10

## v44.10で変わった点

下のv43.00の記録と違う所は、こちらを使ってください。

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

# 範囲のメッシュと同じ entity に付ける
zone_event_component<public> := class<final_super>(component):
    var Subscriptions:[]cancelable = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Mesh := Entity.GetComponent[mesh_component]):
            set Subscriptions = array{
                Mesh.EntityEnteredEvent.Subscribe(OnEntered),
                Mesh.EntityExitedEvent.Subscribe(OnExited)}

    OnEndSimulation<override>():void =
        for (S : Subscriptions):
            S.Cancel()
        set Subscriptions = array{}
        (super:)OnEndSimulation()

    OnEntered(Other:entity):void =
        if (Agent := Other.GetComponent[possessable_component].Agent?, Player := player[Agent]):
            Print("entered")

    OnExited(Other:entity):void =
        if (Agent := Other.GetComponent[possessable_component].Agent?, Player := player[Agent]):
            Print("exited")
```
（型チェック済み・v44.10）

範囲のメッシュに付けて、入退場を受け取るcomponentです。`EntityEnteredEvent`が渡すのはキャラクターのentityで、`Other.GetComponent[possessable_component].Agent?`からagent（player）が取れます。

`Collidable = false`でも、入退場イベントは届きました。ただ、人はまだ止まります（床に乗れます）。すり抜けさせたい場合は`Queryable = false`ですが、そうするとEntityEnteredEventとFindOverlapHitsも効かなくなります。

そのため、押し出されずに検知もしたい範囲には、コリジョンプロファイルがOverlap（重なりの検知だけ）のメッシュを使いましょう。標準のcubeを範囲に使うと、入った人は押し出されます。

v43.00の時点ではプレイヤーを取り出せず、位置のポーリングを使っていました。この方法は今も有効です。検知は1entityに1つの共有componentにして、scene_eventで知らせます。動かすのはラウンド中だけにします。

## v43.00で分かったこと

`mesh_component.EntityEnteredEvent`は、別のentityが重なり始めたときに来ます。来るには、メッシュに**単純コリジョン**があって、コリジョンのプロファイルが重なりを許すもの（OverlapAllなど）で、**Collidable=true**であることが必要です。どれかが欠けると、1回も来ません。

digestの説明は「Queryableを切ると入退場イベントも止まる」だけです。

プレイヤーが入った瞬間にも1件届きます。ところが渡されるentityは、`agent[ ]`・`fort_character[ ]`（→ `GetAgent[]`）・親の`agent[ ]`のどれにもキャストできず、**誰が入ったか分かりませんでした**。PCGなどで置いた床や柵のアクターとの重なりも、開始直後に大量に届きます。

v42系までは、Collidable=false / Queryable=trueにした検知ゾーンで入退場を取る書き方が、広く使われていました。`agent[Other]`で取って、だめならcomponentからfort_characterを探す形です。v43.00では、Collidable=falseだと重なりが起きず、起きてもentityからプレイヤーを取り出せませんでした。

それと、Verseのmesh_componentには、コリジョンのプロファイルを変える項目がありません（collision_profileはcollision_element用です）。プロファイルはメッシュアセット側で決まります。Blocking Volume（UEのアクター）はScene Graphのイベントを持たないので、Verseに接触を知らせてくれません。

## やり方

### 1. 判定の方法: 位置のポーリング

0.25秒ごとに、プレイスペースの全プレイヤーのキャラクター位置を、ゾーンの箱の範囲と比べる方法です。v43.00では、テレポートの0.1〜0.2秒後に「入った」「出た」が1回ずつ取れます。リスポーンでの移動も取れます。

箱の範囲は、箱のentityの`GetGlobalTransform()`を`FromTransform`でUE座標に直して、メッシュの大きさ×Scaleから出します。`/UnrealEngine.com/Temporary/SpatialMath`を使う書き方でも動きますが、Temporaryはv44.00で非推奨とされています。新しく書くなら`/Verse.org/SpatialMath`を使ってください（[座標系の対応とBP Actor → entity変換](CoordinatesAndBpConversion.md)の1）。

```verse
@editable
HeightMargin<public>:float = 100.0

OnSimulate<override>()<suspends>:void =
    loop:
        Sleep(0.25)
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (P : Playspace.GetPlayers()):
                if (C := P.GetFortCharacter[], C.IsActive[], IsInsideArea(C.GetTransform().Translation)?):
                    Enter(P)
                else:
                    Leave(P)   # キャラクターが無い（倒れた・抜けた）ときも出たことにする

# 100cm の立方体・原点が底面中央のメッシュを、Scale で広げて使う場合
IsInsideArea(Pos:vector3)<transacts>:logic =
    var Found:logic = false
    for (Area : Areas):
        T := FromTransform(Area.Entity.GetGlobalTransform())
        if:
            Abs(Pos.X - T.Translation.X) <= 50.0 * T.Scale.X
            Abs(Pos.Y - T.Translation.Y) <= 50.0 * T.Scale.Y
            Pos.Z >= T.Translation.Z - HeightMargin
            Pos.Z <= T.Translation.Z + 100.0 * T.Scale.Z + HeightMargin
        then:
            set Found = true
    Found
```

EnterとLeaveでは、「プレイヤーごとに中にいるか（`[player]logic`）」と人数を持っておきます。変化したときだけイベントを出すので、重複しません。`fort_character.GetTransform()`はUE座標（X前・Y右・Z上、cm）です。

忘れやすいのが高さの余裕（HeightMargin）で、`@editable`にします（デフォルト100）。床板のような薄いボリューム（Scale.Zが小さい）では、キャラクターの中心が箱の上に出るので、300くらい要ります。判定は`Pos.Z >= Z - HeightMargin`と`Pos.Z <= Z + 100 * Scale.Z + HeightMargin`です。

円柱のメッシュなら、水平方向は`DeltaX² + DeltaY² <= HalfX * HalfY`で見ます。回転は見ていません。

`Entity.FindOverlapHits()`と併用する場合は、位置判定を主にして、補助にとどめてください。

### 2. 見えない箱の設定（重なりイベントも使う場合）

| 項目 | 値 | 理由 |
|---|---|---|
| メッシュアセットの単純コリジョン | 箱を1つ | OBJなどから取り込んだメッシュには無く、無いと重なりが起きません |
| コリジョンのプロファイル（アセット） | OverlapAll | BlockAllだとプレイヤーが中に入れません |
| Collidable | **true** | v43.00ではfalseにすると重なりも起きませんでした（v44.10ではfalseでも届きます） |
| Queryable | true | falseだと入退場イベントが止まります（digest） |
| Visible | false | 見た目だけ消します |

OverlapAllにしておけば、プレイヤーの移動やテレポートを止めません。v43.00では、重なりイベントは「何かが入った」の合図（ログ、件数）にだけ使い、プレイヤーの特定には使いませんでした。Subscribeの戻り値は保持して、OnEndSimulationでCancelしてください。

### 3. 検知は1 entityに1つの共有component（継承せず、scene_eventで知らせる）

ボリュームのentityに、zone_detector_componentを1つ置きます。ポーリング・重なり・`[player]fort_character`を持つのは、ここだけです。**ほかのcomponentは継承せず**、同じentityか祖先に置いて受け取ります。こうすれば[同じ基底のcomponentを1つのentityに複数付けるとき](OneComponentPerBasePerEntity.md)の制約にも掛かりません。

受け取り方は2通りあります。1つは、OnReceiveでzone_entered_event / zone_exited_eventを受ける方法です。SendUpで届き、Player・`Character:fort_character`・送り元の`Volume:entity`を持っていて、消費はしません。受け手は`Entered.Volume = Entity`で自分のボリュームかを見分けます。

もう1つは、`Entity.GetComponent[zone_detector_component]`で取る方法です。PlayerEnteredEvent / PlayerExitedEvent（`listenable(player)`。MakeProxyListenableで、外からSignalできないようにします）をAwaitかSubscribeします。`GetPlayersInside()` / `IsInside[Player]` / `InsideCount()` / `FindCharacterEntity[Player]` / `WaitUntilLeft(Player)`を呼んでも大丈夫です。

```verse
zone_entered_event<public> := class(scene_event):
    Player<public>:player
    Character<public>:fort_character
    Volume<public>:entity

# 受け手（同じ entity か祖先の component）
OnReceive<override>(SceneEvent:scene_event):logic =
    if (Entered := zone_entered_event[SceneEvent], Entered.Volume = Entity):
        ...
    false
```

検知側を置き忘れたときに気付けるように、受け手はOnBeginSimulationでzone_detector_componentが無ければPrintしておきましょう。開始時には、Verseから`Mesh.Collidable = true`と`Mesh.Queryable = true`を入れます。重なりを取るためで、OverlapAllのメッシュならプレイヤーは止まりません。

次に、**ラウンド中だけ動くようにします**。

```verse
(Owner:entity).SubscribeRounds<public>(Body:type{_()<suspends>:void}):?cancelable =
    if (Manager := Owner.GetFortRoundManager[]):
        Subscription := Manager.SubscribeRoundStarted(Body)
        option{Subscription}
    else:
        false
```

`fort_round_manager.SubscribeRoundStarted(RunRound)`に、ポーリングのループを渡します。ラウンドの進行中ならすぐ動き、ラウンドが終わるとコールバックは自動でキャンセルされます。対象外のときは動きません。

`SubscribeRoundEnded(LeaveAll)`では、まだ中にいる人ぶんのexitedを送って、mapを空にします。戻り値のcancelableはno_rollbackなので、一度変数に入れてからsetしてください。OnEndSimulationでCancelして、`LeaveAll()`します。round managerを使うのは、検知やNPC生成など最小限にします。

「無人から有人」「有人から無人」は、受け手がInsideCount()の変化を見て判断します。呼ぶのは出来事があったときだけです。

基底のcomponentを継承して、派生でOnPlayerEntered / OnPlayerExitedをオーバーライドする書き方だと、エディタでは同じentityに2つ目の派生を付けられません。共有componentとscene_eventなら、受け手をいくつでも足せます。

### 4. player ⇄ entityの行き来

**playerからキャラクターのentity**は、`Player.GetFortCharacter[].GetEntity[]`で取れます。v43.00のdigest（`/Fortnite.com/Characters`）では`GetEntity<public>()<transacts><decides>:entity`という宣言です。アビリティやカメラの対象、`FindCharacterEntity[Player]`の値に使います。

逆の**重なりで渡されるentityからplayer**は、v43.00では、次の3通りがどれも失敗します。`agent[Other]`、`fort_character[Other]` → `GetAgent[]`、`Other.GetParent[]` → `agent`の3つです。

なお、entityにはGetAgentがありません。GetAgentはfort_characterのメソッドで、逆向きのGetEntityもfort_characterにあります。

### 5. 受け手が不明なのでセンサーはSendUp

ゾーンは、通知を誰が受けるのかを知りません。そのため、どの壁かなどの情報を付けて、入退場を親へSendUpします。入れ子の子ゾーンは、親に拾わせたくないときだけ消費してください（[scene_eventの消費（OnReceiveの戻り値）規約](SceneEventConsumption.md)）。

### 6. 重なり・連続反応の対策

同じ意味のゾーンが重なる場合は、参照カウントにします（[プレイヤー状態タグ](PlayerStateTags.md)）。角などで何度も反応する場合は、プレイヤーごとのクールダウン（例: 1.2秒）を入れましょう。ポーリングなら、ゾーンの間に通路などの隙間を空けておくと、境界での行き来が起きにくくなります。

### 7. Blocking Volumeの接触検知

各面を30cm大きくした非表示の箱メッシュを、同じ位置と向きに重ねます。その中に入ったら「壁に触れた」とみなします。v43.00では、1の位置判定か、2の設定の箱で取ります。

### 8. 見え方の出し分け

「中にいる人には見せない」というやり方は、[実行時のentity生成・プレハブ・追従・後片付け](RuntimeEntityConstruction.md)の3（SetPresentableToPlayers）を見てください。

### 9. 最初から範囲内にスポーンした人には、入場イベントが来ない: 位置判定で補う

プレイヤースポナーが範囲の中にあると、最初から中にいるので入場イベントが来ません。メッシュの入場イベントで状態IDを付けていると、状態が付かないままになります。

直し方は、範囲のcomponent側でまとめて対応します。ラウンド開始時の全員、途中参加、リスポーン、強制移動をきっかけに、少し待ってから確認します。短い間隔で一定時間、キャラの位置が箱の中かを計算で判定してください。箱は基本形状メッシュ（-50〜50の立方体×スケール、回転込み）です。

位置で入れた人には退出イベントが来ないので、箱から少し離れたら外してあげます。確認は世代番号で打ち切ります（[非同期処理の防御パターン](ConcurrencyGuards.md)の1）。

## やってしまいがちなこと

v43.00では、重なりイベントだけだと誰が入ったのか分かりませんでした。見えない箱を`Collidable=false`にすると、イベント自体が来ませんでした。

判定を止めたいのにVisibleだけを切ったり、見た目だけ消したいのにQueryableを切ったりするのも避けてください。撃破・リスポーン・強制テレポートでは、退出の処理を忘れないようにします。ポーリングなら、キャラクターが無いときにLeaveしてください。

検知の基底を継承して機能ごとの派生を作っても、エディタでは、同じentityに2つ目の派生を付けられません。共有componentとscene_eventにしましょう。

薄い床板でHeightMarginをデフォルト値のまま使うと、乗っても「入った」になりません。それから、対象外のときはポーリングを回さず、ラウンド終了のときは中にいる人のexitedを送ってください。

## 関連
- [同じ基底のcomponentを1つのentityに複数付けるとき](OneComponentPerBasePerEntity.md)
- [scene_eventの消費（OnReceiveの戻り値）規約](SceneEventConsumption.md)
- [プレイヤー状態タグ](PlayerStateTags.md)
- [非同期処理の防御パターン](ConcurrencyGuards.md)
- [実行時のentity生成・プレハブ・追従・後片付け](RuntimeEntityConstruction.md)
- [Scene Graph標準component / APIの制約と回避](SceneGraphApiConstraints.md)
