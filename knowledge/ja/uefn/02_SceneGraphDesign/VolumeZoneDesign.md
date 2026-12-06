# 範囲検知（Volume / ゾーン）の設計

> 要約: ゾーンの「プレイヤーが入った/出た」は、v43.00 では プレイヤー位置のポーリング（箱の範囲との比較）で取るのが確実（`FindOverlapHits` の併用は未検証）。`mesh_component.EntityEnteredEvent` は「何かが重なった」の合図にはなるが、渡される entity からプレイヤーを取り出せなかった。検知は 1 entity に 1 つの共有 component（has-a ＋ scene_event）にし、ラウンドでゲートする。見えない箱の設定（OverlapAll・単純コリジョン・Collidable=true）、重なり対策の定型。
> 対象: UEFN v43.00 ／ 確かさ: 確認済み（v43.00。節ごとの印がある箇所を除く）

## 問題 / 背景
- `mesh_component.EntityEnteredEvent` は「別の entity が重なり始めた」ときに来る。v43.00 では次のことが分かった。
  - 来るには、メッシュに**単純コリジョン**があり、コリジョンのプロファイルが重なりを通すもの（OverlapAll など）で、**Collidable=true** であること。どれかが欠けると 1 回も来なかった。digest の説明は「Queryable を切ると入退場イベントも止まる」だけ。
  - プレイヤーが入った瞬間にも 1 件届く。ただ、渡される entity は `agent[ ]`・`fort_character[ ]`（→ `GetAgent[]`）・親の `agent[ ]` のどれにもキャストできず、**誰が入ったか分からなかった**。
  - PCG などで置いた床・柵などのアクターとの重なりも、開始直後に大量に届く。
- v42 系までは、検知ゾーンを Collidable=false / Queryable=true とし、EntityEnteredEvent で入退場を取る書き方が広く使われていた（entity → agent は `agent[Other]`、だめなら component から `fort_character` を探す）。v43.00 では、Collidable=false だと重なりが起きず、起きても entity からプレイヤーを取り出せなかった。
- Verse の mesh_component には、コリジョンのプロファイルを変える項目が無い（`collision_profile` は collision_element 用）。プロファイルはメッシュアセット側で決まる。
- Blocking Volume（UE のアクター）は Scene Graph のイベントを持たず、Verse に接触を知らせない。

## 解決策

### 1. 判定の方法: 位置のポーリング（確認済み（v43.00））
- 0.25 秒ごとに、プレイスペースの全プレイヤーのキャラクター位置を、ゾーンの箱の範囲と比べる。
- 複数のゾーンで、テレポートの 0.1〜0.2 秒後に「入った」「出た」が 1 回ずつ取れた。リスポーンによる移動も取れた。
- 箱の範囲は、箱の entity の `GetGlobalTransform()` を `FromTransform` で UE 座標に直して、メッシュの大きさ × Scale から出す（`/UnrealEngine.com/Temporary/SpatialMath` を使う書き方。v43.00 で確認した。Temporary は v44.00 で非推奨とされているので、新規は `/Verse.org/SpatialMath` で書く。[CoordinatesAndBpConversion](CoordinatesAndBpConversion.md) の 1）。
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
- `Enter` / `Leave` は「プレイヤーごとの中にいるか（`[player]logic`）」と人数を持ち、変化したときだけイベントを出す。そうすると重複しない。
- `fort_character.GetTransform()` は UE 座標（X 前・Y 右・Z 上、cm）。
- **高さの余裕（HeightMargin）を @editable にする**（既定 100、確認済み（v43.00））。床板のような薄いボリューム（Scale.Z が小さい）ではキャラクターの中心が箱の上に出るので 300 程度が要る。`Pos.Z >= Z - HeightMargin`、`Pos.Z <= Z + 100 * Scale.Z + HeightMargin`。
- 円柱メッシュなら水平は `DeltaX² + DeltaY² <= HalfX * HalfY` で見る。回転は見ない。
- 確実なのは位置のポーリングだけ。`Entity.FindOverlapHits()` を併用して `Hit.TargetComponent.Entity` からキャラクターを取る形は未検証（重なりペイロードの entity → `fort_character` の取り出し（component のキャスト）が常に成功するかは未確認）。併用するなら、位置判定を主にして補助にとどめる。

### 2. 見えない箱の設定（重なりイベントも使う場合）
| 項目 | 値 | 理由 |
|---|---|---|
| メッシュアセットの単純コリジョン | 箱を 1 つ | OBJ などから取り込んだメッシュには無い。無いと重なりが起きない |
| コリジョンのプロファイル（アセット） | OverlapAll | BlockAll だとプレイヤーが中に入れない |
| Collidable | **true** | false にすると重なりも起きなかった |
| Queryable | true | false だと入退場イベントが止まる（digest） |
| Visible | false | 見た目だけ消す |
- OverlapAll にしておけば、プレイヤーの移動やテレポートを止めない。
- 重なりイベントは「何かが入った」の合図（ログ、件数）だけに使う。プレイヤーの特定には使わない。
- Subscribe の戻り値は保持し、OnEndSimulation で Cancel する。

### 3. 検知は 1 entity に 1 つの共有 component（継承ではなく has-a ＋ scene_event）
- ボリュームの entity に `zone_detector_component` を 1 つ置く。検知（ポーリング・重なり・`[player]fort_character`）はここだけが持ち、**ほかの component は継承せず**、同じ entity か祖先に置いて受け取る（[OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md) の制約にも掛からない）。
- 受け取り方は 2 通り。
  - `OnReceive` で `zone_entered_event` / `zone_exited_event`（SendUp。`Player`・`Character:fort_character`・送り元 `Volume:entity` を持つ。消費しない）を受ける。受け手は `Entered.Volume = Entity` で自分のボリュームか見分ける。
  - `Entity.GetComponent[zone_detector_component]` で取り、`PlayerEnteredEvent` / `PlayerExitedEvent`（`listenable(player)`。`MakeProxyListenable` で Signal を外から封じる）を Await / Subscribe するか、`GetPlayersInside()` / `IsInside[Player]` / `InsideCount()` / `FindCharacterEntity[Player]` / `WaitUntilLeft(Player)` を呼ぶ。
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
- 置き忘れに気付くため、受け手は OnBeginSimulation で `Entity.GetComponent[zone_detector_component]` が無ければ Print する。
- 開始時に `Mesh.Collidable = true` / `Mesh.Queryable = true` を Verse から入れる（重なりを取るため。OverlapAll のメッシュならプレイヤーは止まらない）。
- **ラウンドでゲートする**（確認済み（v43.00））: `fort_round_manager.SubscribeRoundStarted(RunRound)` にポーリングのループを渡す（ラウンド進行中なら即動き、ラウンド終了でコールバックは自動キャンセル。対象外のときは動かない）。`SubscribeRoundEnded(LeaveAll)` で「まだ中にいる人ぶんの exited を送って map を空にする」。戻り値 `cancelable` は no_rollback なので変数に入れてから set し、OnEndSimulation で Cancel して `LeaveAll()`。round manager を使うのは検知と NPC 生成など最小限にする。
```verse
# 断片
(Owner:entity).SubscribeRounds<public>(Body:type{_()<suspends>:void}):?cancelable =
    if (Manager := Owner.GetFortRoundManager[]):
        option{Manager.SubscribeRoundStarted(Body)}
    else:
        false
```
- ゾーン単位の「無人→有人」「有人→無人」は `InsideCount()` の変化で受け手が判断する（出来事のときだけ呼ぶ）。
- 以前は「基底 component を継承し、派生で OnPlayerEntered / OnPlayerExited を override する」書き方が使われていたが、同じ entity に 2 つ目の派生が付かないため、共有 component ＋ scene_event（has-a）に切り替えた。`fort_character.GetEntity[]` で逆向きに取れることは digest と実機で確かめた。

### 4. player ⇄ entity の行き来
- **player → キャラクターの entity**: `Player.GetFortCharacter[].GetEntity[]`（v43.00 digest `/Fortnite.com/Characters`: `GetEntity<public>()<transacts><decides>:entity`。確認済み（v43.00））。アビリティやカメラの対象、`FindCharacterEntity[Player]` の値に使う。
- **重なりペイロードの entity → player**: v43.00 で試した 3 通り（`agent[Other]`、`fort_character[Other]` → `GetAgent[]`、`Other.GetParent[]` → `agent`）は失敗した。未検証: `Other.GetComponents()` から `fort_character` にキャストできる component を探す書き方は、`FindOverlapHits` の結果に対して使っている実装があるが、単独で常に取れるかは確かめていない。取れないときは位置判定で補う（1 の位置のポーリング）。
- `entity` には `GetAgent` が無い（`GetAgent` は `fort_character` のメソッド）。逆向きの `GetEntity` は `fort_character` にある。

### 5. 受け手が不明なのでセンサーは SendUp
ゾーンは通知の受け手を知らない。そのため入退場を（どの壁かなどの情報付きで）親へ SendUp する。入れ子の子ゾーンは、親に拾わせたくないときだけ消費する（[SceneEventConsumption](SceneEventConsumption.md)）。

### 6. 重なり・連続反応の対策
- 同じ意味のゾーンが重なる場合は参照カウントにする（[PlayerStateTags](PlayerStateTags.md)）。
- 角などでの連続反応には、プレイヤーごとのクールダウンを入れる（例 1.2 秒）。
- ポーリングの場合、ゾーンの間に隙間（通路など）を空けておくと、境界での行き来が起きにくい。
- 物を「置く・納める」範囲は足場の内側に収める（片側だけ確認（v43.10））。納品の円柱が足場の小島より大きく、プレイヤーの後ろに連なる荷物が、足場の外のすき間で範囲に入ってそこに置かれ、島の外へ落ちた。範囲を足場の上に絞り、置くときに少し中心へ寄せて直った。

### 7. Blocking Volume の接触検知
各面を 30cm 大きくした非表示の箱メッシュを、同じ位置・向きに重ねる。その中に入ったら「壁に触れた」とみなす。v43.00 では、上の 1 の位置判定か、2 の設定の箱で取る。

### 8. 見え方の出し分け
「中にいる人には見せない」は [RuntimeEntityConstruction](RuntimeEntityConstruction.md) の 3（SetPresentableToPlayers）。未検証（v43 以降で変わった可能性）。

### 9. 最初から範囲内にスポーンした人には、入場イベントが来ない: 位置判定で補う（片側だけ確認）
- メッシュの入場イベントで状態 ID を付ける範囲は、プレイヤースポナーが範囲内にある（最初から中にいる）と入場イベントが来ず、状態が付かない。ログでは、スポーン直後の HUD の非表示が 1 回だけ出て、その後は再び出なかった。
- 対策（範囲 component の共通修正）: 確認のきっかけ（ラウンド開始時の全員、途中参加、リスポーン、強制移動）で、最初の確認前に短く待ち、短い間隔で一定時間、キャラの位置が箱の中かを計算で判定する。箱は基本形状メッシュ（-50〜50 の立方体 × スケール、回転込み）。
- 位置で入れた人は退出イベントが来ないので、箱から少し離れたら外す。確認は世代番号で打ち切る（[ConcurrencyGuards](ConcurrencyGuards.md) の 1）。重なり検出（`FindOverlapHits`）がキャラを返すかは未確認だったので使わなかった。確かめたのは、症状のログの観察と、設計から同じ症状が起きると説明できることまで（対策後の実機確認は無い）。

## アンチパターン
- プレイヤーの出入りを重なりイベントだけで取る（v43.00 では誰が入ったか分からない）。
- 見えない箱を Collidable=false にして重なりイベントを待つ（来ない）。
- 判定を止めたいのに Visible だけ切る／見た目だけ消したいのに Queryable を切る。
- 撃破・リスポーン・強制テレポートで退出処理をしない（ポーリングならキャラクターが無いときに Leave する）。
- 検知の基底を継承して機能ごとの派生を作る（同じ entity に 2 つ目の派生が付かない。共有 component ＋ scene_event にする）。
- 薄い床板に HeightMargin 既定値のまま使い、乗っても「入った」にならない。
- 対象外のときもポーリングを回す／ラウンド終了時に中にいる人の exited を送らない。

## 関連
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md)
- [SceneEventConsumption](SceneEventConsumption.md)
- [PlayerStateTags](PlayerStateTags.md)
- [ConcurrencyGuards](ConcurrencyGuards.md)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md)
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md)
