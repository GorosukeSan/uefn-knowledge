# プレイヤーの状態タグとエリア所属の管理

> 要約: 「区画 A にいる」「機能 B の最中」「入力禁止」などのプレイヤー状態を文字列 ID 集合で表し、Volume の出入り・重なり・HUD の付け外しと整合させる方法。エリアごとに挙動を変える島で使う。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認

## 問題 / 背景
- Verse の tag は entity 用で、プレイヤーには付けられない（エンジン標準の tag_component も v43.00 時点では無い）。
- 同じ状態を付ける Volume が重なっていると、片方を出ただけで状態が外れる。
- 最初から Volume の中にいた人には Enter イベントが来ない。退出・撃破・リスポーン・テレポートでも Exit が来ないことがある。
- 全体リセット系の処理が、無関係なエリアのプレイヤーの HUD 非表示まで戻してしまう。

## 解決策

### 1. 状態は「プレイヤーごとの文字列 ID 集合」で持ち、差分を出来事として配る
- プレイヤー管理側に `[player][]string`（状態 ID の集合）を持ち、付け外しのたびに更新イベントを出す。
- 受け側（分析・UI）は前回集合との差分から「入った/出た」を作る。通知を取りこぼしても次の通知で整合する。
- 入力キーや UI は「必須 ID 一覧（全部必要）」/「禁止 ID 一覧（1 つでもあれば不可）」の 2 つの `@editable` で条件化し、キーごとに Verse の分岐を書かない。開いている UI に禁止 ID が付いたら、更新イベントを待って閉じる。
- 区画の所属も「区画 ID を状態として付ける」で表すと、リスポーン時にその ID を持つ区画だけが反応できる。

### 2. 重なる Volume は「入っている数」を数え、0↔1 の遷移でだけ付け外す
- エリアの親 component がプレイヤーごとの InsideCount を持ち、0→1 で付与、1→0 で除去。子 Volume は enableable にし、無効中も出入りは記録して、有効化時に中の人へ反映する。
- 退出・最終撃破・リスポーン・強制テレポート・ラウンド終了でも Leave 扱いにする（出入りイベントが来ないケース）。

### 3. 「いま中にいる人」は発火時点で問い合わせる
- 一斉移動などは、トリガーが発火した瞬間の `volume_device.GetAgentsInVolume()` で対象を決める。Enter の積み上げに頼らない。
- 入口 Volume では exited を購読しない（開始時のテレポート直後に必ず来る）。

### 4. 重なった entity からプレイヤーを取り出す共通関数を 1 つ持つ
```verse
# 断片: 拡張メソッドの例。重なった entity からプレイヤーを取り出す
(Other:entity).GetPlayerAgent()<decides><transacts>:player =
    Character := first:
        Component : Other.GetComponents()
        fort_character[Component]
    player[Character.GetAgent[]]
```
- NPC も agent なので、プレイヤーに限るなら `player[]` キャストで落とす。キャラクター entity が「誰かのキャラか」を判定するときは `Playspace.GetParticipants()` の `GetFortCharacter[].GetEntity[]` と比較する（アイテムの持ち主探しの関数では、キャラ本体を相手として見分けられない）。
- 同種の拡張メソッドが各システムに重複定義されがちなので、共通ユーティリティに 1 つ置く。
- 出入り検知は抽象基底（`OnPlayerEntered/Exited(Player, Character)` を override するだけ）にして、パッド・報酬の付与・会話ゾーンなどで継承して再利用する。

### 5. HUD の付け外しは「自分が隠したプレイヤーだけ」戻す
- HUD を隠す自作 component（`hud_controller_device` を包むもの等）には「自分が隠したプレイヤーだけ戻す」フラグを持たせて有効にする。全体通知（リスポーン・強制移動・ラウンド終了）で全員の HUD を戻すと、別エリアの非表示まで解除され、順序次第で打ち消し合う。
- エリア移動時は「前の場所を出る（戻す）→ 新しい場所で隠す」の順。逆だと隠した直後に戻される。
- デバイス適用で HUD が戻ることがあるので、移動・固定が完了するまで隠し直す（1 フレーム見えることは許容）。
- **参加・リスポーン直後に付けた「標準 HUD を隠す」設定は、出現直後の HUD の組み直しで外れる**（未検証: ログの傍証のみ。クライアントログに「Tried to Add an already active Scene: …Minimap」が出て、ミニマップが出た）。「状態表示を隠しホットバーは残す」HUD 制御の理由を参加直後（リスポーンと同時）に付けた例。出現が落ち着いてから（0.5 秒後）に HUD の分だけ再適用する。同じ Key の理由は置き換えなので何度掛けても重ならない。音（Audio Mixer）の掛け直しは、同じミックスを聞く他人にもフェードがかかるので分けて扱う。

### 6. テストプレイヤー（Test Player）は player ではない（片側だけ確認（v43.00〜v43.10 実機））
- テストプレイヤーは `player` にキャストできず、`GetPlayers()` / `PlayerAddedEvent` に入らない。`GetParticipants()` / `ParticipantAddedEvent()` / `ParticipantRemovedEvent()` には入る（公式ドキュメントもテストプレイヤーで試すなら GetParticipants 系を勧めている）。player 前提の機能は、テストプレイヤーを**黙って無視する**。
- テストプレイヤーで確かめたい処理（区画への入場・名簿・移動）は `agent` で受ける。UI・報酬・セーブだけ `player` に残す。HUD の仲間欄には「Unnamed Pawn」と出る。
- 本物のプレイヤーと違う点（v43.00〜v43.10 時点）: Verse からも NPC からもダメージを受けない（無敵設定ではない）、キー入力を持たない、ナビメッシュの無い場所では 1.5m 先でも移動が `unreachable`、回復の道具が効かない、開始地点に出ない回があった（agent で受ける作りにした後は開始地点への移動まで通った回もある）。遠くのテストプレイヤーは体が消えてツルハシだけ見えることがある。参加者の定義の置き方によっては検証エラー（この使い方では無効）になる。
- 未検証: 退出・終了後もテストプレイヤーがチームに残る（録画の味方一覧に残っていた。1 回の観測）。
- **撃破・ダウン・チーム・途中参加の検証は、2 つ目のアカウントで本物のクライアントを 2 つそろえて行う**。テストプレイヤーでの途中参加では「ダウンせず直接撃破」のような本物では起きない異常が出た。1 人だけのときは味方がいないので DBNO にならず直接撃破になる。実機の回は画面録画を付けると後で比べられる。

### 7. 参加者の状態は 1 人 1 つの enum ＋名簿 map、変更口 1 つ＋実状態の見張り（片側だけ確認（v43.10 実機、2 人））
- 「撃破済み一覧」「途中参加待ち」「最後の 1 人か」のように意味の重なる変数を別々に持つと、1 つの通知（例: ラウンドの出し直しの復帰通知）が届かなかっただけで食い違い、誤って終了判定する。
- 状態は 1 人 1 つの enum（例: 入場 / 戦闘 / リスポーン中 / 観戦）にし、名簿 map の持ち主を 1 つの component に決め（外す口 `Remove` も同じ component に置く）る。変える入口は 1 つで、変化のたびに「通知 → 終了判定 → クラス調整」の順で処理する。
- 0.5 秒ごとの見張りでキャラクターの実状態と突き合わせ、取りこぼしを補正する。直すときは、旧コードで不具合を再現してから新コードで同じシナリオを流す。

（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

participant_state<public> := enum{Entering, Fighting, Respawning, Spectating}

roster_component<public> := class<final_super>(component):
    ParticipantChangedEvent<public>:event(agent) = event(agent){}
    var States<private>:[agent]participant_state = map{}

    # 変更口はここ 1 つ。呼ぶのは入場・撃破・リスポーンなどの通知を受けた側
    SetState<public>(Agent:agent, New:participant_state):void =
        if (set States[Agent] = New):
            ParticipantChangedEvent.Signal(Agent)

    # 名簿から外す口: 退出した agent の状態を消す。呼ぶのは退出の通知を受けた側。
    # map から要素を消せないので、残す agent だけで作り直す
    Remove<public>(Agent:agent):void =
        var Remaining:[agent]participant_state = map{}
        for (Key->Value : States, Key <> Agent):
            if (set Remaining[Key] = Value) {}
        set States = Remaining

    # 受け手: 変化のたびに「終了判定 → クラス調整」の順で処理する
    # 同じフレームに複数回 Signal されると取りこぼすおそれがある（→ 11、未検証）
    OnSimulate<override>()<suspends>:void =
        loop:
            Agent := ParticipantChangedEvent.Await()
            CheckRoundEnd()
            AdjustClass(Agent)

    CheckRoundEnd():void =
        Print("終了判定")

    AdjustClass(Agent:agent):void =
        if (States[Agent] = participant_state.Spectating):
            Print("観戦に移った")
```

### 8. 場所は「エリア（常に 1 つ）」と「ランドマーク（0 か 1）」の 2 層で持つ（設計の決まり。未検証）
- エリア（区画 A・B・C など）はプレイヤーごとに必ず 1 つ。ランドマーク（固定視点の場所・会話中・隠れ場所など）は 0 か 1。同じ層どうしは排他、層をまたぐのは並列してよい。
- ランドマークが重なる（儀式の途中で会話が始まる等）ときは「入った順の配列（スタック）」で持ち、後から入ったものが終わったら前の場所へ戻す。
- 場所の指定が必須の component は、`@editable` で場所を選ばせず「抽象クラス＋場所ごとの派生」にする（[02_SceneGraphDesign/AbstractBaseAndKitPattern](../02_SceneGraphDesign/AbstractBaseAndKitPattern.md) の 9）。

### 9. エリア・入退出・重なりの抜けの探し方（片側だけ確認（v43.10 実機、ゲーム内の MCP 操作））
- 静的な確認（コードを読む）で候補を出し、ゲーム内で「意地悪な操作」をして確かめる。見つかった典型:
  1. 入口で待つだけでエリアが変わり、出ても戻らない。
  2. 退出ポータルが状態管理の component を通らず、体の位置と状態がずれる。
  3. リザルト表示中の人が「区画 A で手が空いている」と数えられ、別イベントの対象になる（所属の印で除外する）。
  4. 開始待ちのまま別エリアへ移ると名簿に残り、後で連れ戻される。
  5. クラス替えのリスポーンで別エリアの後片付けが走り、エリアが上書きされる。
- 対策の型は「エリアが変わったら、その機能の参加を終える受け口」と「そのエリアにいる人だけ戻す」。テレポートなど歩いては起きない経路は優先度を下げ、記録だけ残す。

### 10. 入場イベントで状態 ID を付ける Volume は、「最初から中にスポーンした人」を位置で補う（片側だけ確認（v43.10 実機ログ））
- `mesh_component.EntityEnteredEvent` で状態 ID（入口エリアなど）を付ける Volume は、プレイヤースポナーが Volume の中にある（最初から中にいる）と入場イベントが来ず、状態が付かない。ログでは、スポーン直後の入口エリアでの HUD の非表示が 1 回だけ出て、その後エントランスにいる間は再び出なかった。
- 状態 ID を付ける Volume の部品全体の修正として、確認のきっかけ（ラウンド開始時の全員、途中参加、リスポーン、強制テレポートの通知）で、**位置判定を足す**:
  1. 最初の確認の前に 0.5 秒待つ。
  2. 0.5 秒ごとに最大 15 秒、キャラの位置が Volume の箱の中かを計算で判定する（立方体メッシュは -50〜50 の立方体 × スケール、回転込み）。
  3. 位置で入れた人には退出イベントが来ないので、箱から少し離れたら外す（閾値は用途で決める）。確認は世代番号で打ち切る。
- `FindOverlapHits` がキャラを返すかは確かめていないので使わなかった（未検証）。Volume の入退場イベントの一般的な性質は [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)。
- 状態 ID が付く Volume の効果（HUD の非表示など）が、出現直後の HUD の組み直しで外れる問題 → 5 の最後。

### 11. 状態 ID の変化は「購読して列に積み、待ち手が順に報告」にする（未検証: 抜けうると判断した設計。実際に抜けるかは v43.00 時点で未検証）
- 1 回の `Signal` で 1 つしか変わらないのに、報告係が `Await` のループで 1 つずつ待つと、1 つの処理の中で何個も状態 ID を変える箇所（区画の切り替えで全員の ID を付け外しする、区画 ID と所属を続けて付ける等）では、2 回目以降の `Signal` が届かないおそれがある（Signal はキューされない）。
- `event.Subscribe`（v43.00 から自前の event も listenable）で差分を列に積み、自前のイベントで待ち手を起こして報告する。受け手の中で直接報告しないのは、ルールの必須・禁止 ID の判定が「状態 ID を変えている処理の途中」で行われてしまうため。
- ラウンドの終わりから始まりまでの変化と、島を抜けた人の変化は積まない。「ちょうど N 個」のルールで N を入れ忘れると全量で発火するので、起動ログで知らせる。

## アンチパターン
- Volume ごとに直接状態を付け外しする（重なりで外れる）。
- 入場イベントだけに頼り、最初から中にスポーンした人に状態を付けない。
- Enter/Exit イベントだけで「中にいる人」を管理する。
- 全員の HUD を一括で戻す。
- テストプレイヤーで撃破・ダウン・チームの挙動を確かめて「動いた」とする（ダメージを受けず、player でもない）。
- 意味の重なる状態（撃破済み一覧と最後の 1 人フラグなど）を別々の変数で持ち、別々の場所から書き換える。

## 関連
- [PlayerJoinAndRoundLifecycle](PlayerJoinAndRoundLifecycle.md)
- [PlayerLeaveCleanup](PlayerLeaveCleanup.md)
- [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md)
- [02_SceneGraphDesign/AbstractBaseAndKitPattern](../02_SceneGraphDesign/AbstractBaseAndKitPattern.md)
