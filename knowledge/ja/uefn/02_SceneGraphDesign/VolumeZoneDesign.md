# 範囲検知（Volume / ゾーン）の設計

> 要約: ゾーンに入ってもイベントが来ない、誰が入ったのか分からない、という場合の、プレイヤーの出入りの取り方をまとめました。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（「v44.10 で変わった点」は v44.10、ほかの節は v43.00。「確認したこと」に別の印がある箇所を除く）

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

そのため、押し出されずに検知もしたい範囲には、当たりのプロファイルが重なり（Overlap）のメッシュを使いましょう。標準のcubeを範囲に使うと、入った人は押し出されます。

v43.00の時点ではプレイヤーを取り出せず、位置のポーリングを使っていました。この方法は今も有効です。検知は1entityに1つの共有componentにして（has-a＋scene_event）、ラウンドでゲートします。

## v43.00で分かったこと

`mesh_component.EntityEnteredEvent`は、別のentityが重なり始めたときに来ます。来るには、メッシュに**単純コリジョン**があって、コリジョンのプロファイルが重なりを通すもの（OverlapAllなど）で、**Collidable=true**であることが必要でした。どれかが欠けると、1回も来ませんでした。

digestの説明は「Queryableを切ると入退場イベントも止まる」だけです。

プレイヤーが入った瞬間にも1件届きます。ところが渡されるentityは、`agent[ ]`・`fort_character[ ]`（→ `GetAgent[]`）・親の`agent[ ]`のどれにもキャストできず、**誰が入ったか分かりませんでした**。PCGなどで置いた床や柵のアクターとの重なりも、開始直後に大量に届きます。

v42系までは、Collidable=false / Queryable=trueにした検知ゾーンで入退場を取る書き方が、広く使われていました。`agent[Other]`で取って、だめならcomponentからfort_characterを探す形です。v43.00では、Collidable=falseだと重なりが起きず、起きてもentityからプレイヤーを取り出せませんでした。

それと、Verseのmesh_componentには、コリジョンのプロファイルを変える項目がありません（collision_profileはcollision_element用です）。プロファイルはメッシュアセット側で決まります。Blocking Volume（UEのアクター）はScene Graphのイベントを持たないので、Verseに接触を知らせてくれません。

## やり方

### 1. 判定の方法: 位置のポーリング

0.25秒ごとに、プレイスペースの全プレイヤーのキャラクター位置を、ゾーンの箱の範囲と比べる方法です。複数のゾーンで試すと、テレポートの0.1〜0.2秒後に「入った」「出た」が1回ずつ取れました。リスポーンでの移動も取れました。

箱の範囲は、箱のentityの`GetGlobalTransform()`を`FromTransform`でUE座標に直して、メッシュの大きさ×Scaleから出します。`/UnrealEngine.com/Temporary/SpatialMath`を使う書き方で確かめましたが、Temporaryはv44.00で非推奨とされています。新しく書くなら`/Verse.org/SpatialMath`を使ってください（[CoordinatesAndBpConversion](CoordinatesAndBpConversion.md)の1）。

```verse
# 断片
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

忘れやすいのが高さの余裕（HeightMargin）で、`@editable`にします（既定100）。床板のような薄いボリューム（Scale.Zが小さい）では、キャラクターの中心が箱の上に出るので、300くらい要ります。判定は`Pos.Z >= Z - HeightMargin`と`Pos.Z <= Z + 100 * Scale.Z + HeightMargin`です。

円柱のメッシュなら、水平方向は`DeltaX² + DeltaY² <= HalfX * HalfY`で見ます。回転は見ていません。

確実なのは、この位置のポーリングだけです。`Entity.FindOverlapHits()`の`Hit.TargetComponent.Entity`からキャラクターを取る形は未検証で、いつも取れるかは分かりません。併用する場合は、位置判定を主にして、補助にとどめてください。

### 2. 見えない箱の設定（重なりイベントも使う場合）

| 項目 | 値 | 理由 |
|---|---|---|
| メッシュアセットの単純コリジョン | 箱を1つ | OBJなどから取り込んだメッシュには無く、無いと重なりが起きません |
| コリジョンのプロファイル（アセット） | OverlapAll | BlockAllだとプレイヤーが中に入れません |
| Collidable | **true** | v43.00ではfalseにすると重なりも起きませんでした（v44.10ではfalseでも届きます） |
| Queryable | true | falseだと入退場イベントが止まります（digest） |
| Visible | false | 見た目だけ消します |

OverlapAllにしておけば、プレイヤーの移動やテレポートを止めません。v43.00では、重なりイベントは「何かが入った」の合図（ログ、件数）にだけ使い、プレイヤーの特定には使いませんでした。Subscribeの戻り値は保持して、OnEndSimulationでCancelしてください。

### 3. 検知は1 entityに1つの共有component（継承ではなくhas-a ＋ scene_event）

ボリュームのentityに、zone_detector_componentを1つ置きます。ポーリング・重なり・`[player]fort_character`を持つのは、ここだけです。**ほかのcomponentは継承せず**、同じentityか祖先に置いて受け取ります。こうすれば[OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)の制約にも掛かりません。

受け取り方は2通りあります。1つは、OnReceiveでzone_entered_event / zone_exited_eventを受ける方法です。SendUpで届き、Player・`Character:fort_character`・送り元の`Volume:entity`を持っていて、消費はしません。受け手は`Entered.Volume = Entity`で自分のボリュームかを見分けます。

もう1つは、`Entity.GetComponent[zone_detector_component]`で取る方法です。PlayerEnteredEvent / PlayerExitedEvent（`listenable(player)`。MakeProxyListenableでSignalを外から封じます）をAwaitかSubscribeします。`GetPlayersInside()` / `IsInside[Player]` / `InsideCount()` / `FindCharacterEntity[Player]` / `WaitUntilLeft(Player)`を呼んでも大丈夫です。

```verse
# 断片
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

次に、**ラウンドでゲートします**。

```verse
# 断片
(Owner:entity).SubscribeRounds<public>(Body:type{_()<suspends>:void}):?cancelable =
    if (Manager := Owner.GetFortRoundManager[]):
        option{Manager.SubscribeRoundStarted(Body)}
    else:
        false
```

`fort_round_manager.SubscribeRoundStarted(RunRound)`に、ポーリングのループを渡します。ラウンドの進行中ならすぐ動き、ラウンドが終わるとコールバックは自動でキャンセルされます。対象外のときは動きません。

`SubscribeRoundEnded(LeaveAll)`では、まだ中にいる人ぶんのexitedを送って、mapを空にします。戻り値のcancelableはno_rollbackなので、一度変数に入れてからsetしてください。OnEndSimulationでCancelして、`LeaveAll()`します。round managerを使うのは、検知やNPC生成など最小限にします。

「無人から有人」「有人から無人」は、受け手がInsideCount()の変化を見て判断します。呼ぶのは出来事があったときだけです。

以前は、基底のcomponentを継承して、派生でOnPlayerEntered / OnPlayerExitedをオーバーライドする書き方でした。ただ、同じentityに2つ目の派生が付かないので、共有componentとscene_eventに切り替えました。`fort_character.GetEntity[]`で逆向きに取れることは、digestと実機で確かめています。

### 4. player ⇄ entityの行き来

**playerからキャラクターのentity**は、`Player.GetFortCharacter[].GetEntity[]`で取れます。v43.00のdigest（`/Fortnite.com/Characters`）では`GetEntity<public>()<transacts><decides>:entity`という宣言です。アビリティやカメラの対象、`FindCharacterEntity[Player]`の値に使います。

逆の**重なりで渡されるentityからplayer**は、v43.00では3通り試して全部失敗しました。`agent[Other]`、`fort_character[Other]` → `GetAgent[]`、`Other.GetParent[]` → `agent`の3つです。

`Other.GetComponents()`からfort_characterにキャストできるcomponentを探す書き方もあります。FindOverlapHitsの結果に使っている実装はありますが、これだけでいつも取れるかは確かめていません。取れないときは、1の位置のポーリングで補ってください。

なお、entityにはGetAgentがありません。GetAgentはfort_characterのメソッドで、逆向きのGetEntityもfort_characterにあります。

### 5. 受け手が不明なのでセンサーはSendUp

ゾーンは、通知を誰が受けるのかを知りません。そのため、どの壁かなどの情報を付けて、入退場を親へSendUpします。入れ子の子ゾーンは、親に拾わせたくないときだけ消費してください（[SceneEventConsumption](SceneEventConsumption.md)）。

### 6. 重なり・連続反応の対策

同じ意味のゾーンが重なる場合は、参照カウントにします（[PlayerStateTags](PlayerStateTags.md)）。角などで何度も反応する場合は、プレイヤーごとのクールダウン（例: 1.2秒）を入れましょう。ポーリングなら、ゾーンの間に通路などの隙間を空けておくと、境界での行き来が起きにくくなります。

### 7. Blocking Volumeの接触検知

各面を30cm大きくした非表示の箱メッシュを、同じ位置と向きに重ねます。その中に入ったら「壁に触れた」とみなします。v43.00では、1の位置判定か、2の設定の箱で取ります。

### 8. 見え方の出し分け

「中にいる人には見せない」というやり方は、[RuntimeEntityConstruction](RuntimeEntityConstruction.md)の3（SetPresentableToPlayers）を見てください。こちらは未検証です（v43以降で変わった可能性があります）。

### 9. 最初から範囲内にスポーンした人には、入場イベントが来ない: 位置判定で補う

プレイヤースポナーが範囲の中にあると、最初から中にいるので入場イベントが来ません。メッシュの入場イベントで状態IDを付けていると、状態が付かないままになります。ログでは、スポーン直後のHUDの非表示が1回だけ出て、その後は出ませんでした。

直し方は、範囲のcomponent側でまとめて対応します。ラウンド開始時の全員、途中参加、リスポーン、強制移動をきっかけに、少し待ってから確認します。短い間隔で一定時間、キャラの位置が箱の中かを計算で判定してください。箱は基本形状メッシュ（-50〜50の立方体×スケール、回転込み）です。

位置で入れた人には退出イベントが来ないので、箱から少し離れたら外してあげます。確認は世代番号で打ち切ります（[ConcurrencyGuards](ConcurrencyGuards.md)の1）。FindOverlapHitsがキャラを返すかは未確認だったので、使っていません。

ここで確かめたのは、症状のログと、設計から同じ症状が起きると説明できる所までです。対策した後の実機確認はしていません。

## やってしまいがちなこと

v43.00では、重なりイベントだけだと誰が入ったのか分かりませんでした。見えない箱を`Collidable=false`にすると、イベント自体が来ませんでした。

判定を止めたいのにVisibleだけを切ったり、見た目だけ消したいのにQueryableを切ったりするのも避けてください。撃破・リスポーン・強制テレポートでは、退出の処理を忘れないようにします。ポーリングなら、キャラクターが無いときにLeaveしてください。

検知の基底を継承して機能ごとの派生を作っても、同じentityに2つ目の派生は付きません。共有componentとscene_eventにしましょう。

薄い床板でHeightMarginを既定値のまま使うと、乗っても「入った」になりません。それから、対象外のときはポーリングを回さず、ラウンド終了のときは中にいる人のexitedを送ってください。

## 確認したこと
- 確認済み（v44.10）: 「v44.10で変わった点」の内容。
- 確認済み（v43.00）: 位置のポーリング、HeightMargin、ラウンドでのゲート、`Player.GetFortCharacter[].GetEntity[]`。
- 片側だけ確認: 9の最初から範囲内にいる人の対策（ログの観察と設計からの説明まで）。
- 未検証: FindOverlapHitsや`Other.GetComponents()`からキャラクターを取る形。
- 未検証: 8の見え方の出し分け（v43以降で変わった可能性）。

## 関連
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [SceneEventConsumption](SceneEventConsumption.md)
- [PlayerStateTags](PlayerStateTags.md)
- [ConcurrencyGuards](ConcurrencyGuards.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md)
