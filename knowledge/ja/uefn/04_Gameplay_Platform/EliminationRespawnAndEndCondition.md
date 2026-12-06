# 撃破・リスポーン・観戦と終了判定

> 要約: ダウン/最終撃破/リスポーンの判定に使うデバイスイベント、リスポーン後の参照の張り直し、観戦者の戻し方、全滅・終了判定と報酬の抜け道対策。サバイバル系やラウンド制のゲームで使う。入場時のクラス変更や `Respawn` が「撃破」として届く問題の対処もある。
> 対象: UEFN v43.00 ／ 確かさ: 片側だけ確認（節ごとに印を付けた。`Respawn(transform)` の多重定義は v44.00 の digest の宣言）

## 問題 / 背景
- Team Settings & Inventory の `TeamMemberSpawnedEvent` は初回スポーンでも発火し、リスポーンと区別できない。
- リスポーンで `fort_character` が作り直され、ラウンド開始時に張った Eliminated 購読やカメラの TargetEntity が古いキャラに残る。
- 入場時のクラス変更（内部で Respawn）や手動リスポーンが「撃破」として届き、ソロで開始直後に GameOver になった。
- 「撃破者数 >= 参加者数」の比較は、退出者が片方のリストだけに残るため誤判定する。

## 解決策

### 1. イベントの使い分け
| 判定 | 使うもの | 注意 |
|---|---|---|
| ダウン表示 | `down_but_not_out_device.AgentDownedEvent` / `AgentRevivedEvent` | ダウンだけではゲームオーバーにしない |
| 最終撃破 | `team_settings_and_inventory_device.TeamMemberEliminatedEvent` | DBNO 猶予後の最終撃破で発火（ダウンでは来ない） |
| リスポーン | `TeamMemberSpawnedEvent` の 2 回目以降 | 初回スポーンも来る |
- 判定はプレイヤー管理側で 1 回だけ行い、`eliminated` / `respawned` として全体に配る。UI・カメラ・アニメ・状態タグの後片付けはこの通知で一括する。
- ビルドで確認（v43.00）。DBNO を絡めたこのイベント構成の実機での発火順は未検証。

### 2. 初回スポーンの区別は自前の集合で行い、購読の遅れに注意
- 同一ラウンドで一度スポーン済みのプレイヤー集合を持ち、2 回目以降だけをリスポーンとして配信する。
- 未検証: デバイスをタグ検索（最大 2 秒）してから `TeamMemberSpawnedEvent` を購読すると、購読前の初回スポーンを取りこぼし、初回/再スポーン判定が 1 回ずれる可能性がある。初回判定をスポーンイベントに依存させず、`GetPlayers()` 時点で「スポーン済み」として初期化しておく。

### 3. リスポーン後は購読と参照を張り直す
- `RespawnedEvent` で、キャラクター単位の購読（`fort_character.EliminatedEvent` 等）とカメラの追従対象を新しいキャラへ張り直す。
- 新しいキャラはすぐ有効にならないことがあるので、0.1 秒間隔で最大 10 回などの有限リトライで取得する。
- 全体の「リスポーン通知」を受けた機能が、それを退出と誤解して本人を別の場所へ戻す不具合があった。所属は各機能が持つ自前の所属リストで判定し、リスポーン通知で所属を外さない。撃破されてリスポーンした人も所属に残し、全滅判定の分母を変えない。

### 4. 観戦中のプレイヤーは Teleport ではなく Respawn で戻す
- 撃破後の観戦者は `fort_character` を持たず、`TeleportTo` / `SetGlobalTransform` は効かない。`/Fortnite.com/FortPlayerUtilities` の `Agent.Respawn(Position, Rotation)` を使う。v44.00 からは `Agent.Respawn(RespawnTransform:(/Verse.org/SpatialMath:)transform)` の多重定義もあり、entity の `GetGlobalTransform()` をそのまま渡せる（v44.00 の digest の宣言。実行時は v44.00 時点で未検証）。
- ラウンドのリセットでは「活動中 → Teleport、観戦中 → Respawn」と分ける。生存者まで Respawn すると所持品や HP が初期化される。
- Scene Graph の transform は `SpatialMath.FromTransform` 等で UE の vector3 / rotation に変換して渡す。

### 5. 終了判定は「いまの参加者の中にアクティブな人がいるか」に一本化
- 判定は退出時と撃破時にだけ行い、「撃破されて観戦中でない参加者」が 0 なら終了。参加者が残っていれば GameOver、誰もいなければ Aborted。
- 数の比較（撃破リスト長 >= 参加者リスト長）はしない。
- 入場直後（入場待ち時間＋猶予秒）は撃破通知を数えない。クラス変更のための Respawn や手動リスポーン（自滅扱い）が撃破として届くため。
- 最後の 1 人が観戦に落ちるとロジックが壊れる設計なら、`playerLives=0`（観戦に落ちない）クラスに切り替える手もある。

呼び出し側は「撃破の通知」と「退出」で、戻り値の無い `CheckEnd` を呼ぶだけでよい。`CheckEnd` が終了を判定して `End` に結果を渡す（型チェック済み・v44.00）。

```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

end_result := enum:
    Cleared
    GameOver
    Aborted

end_check_device := class(creative_device):

    @editable
    EnterGraceSeconds : float = 3.5

    var EnterTime : float = 0.0
    var Participants : []agent = array{}
    var EliminatedAgents : []agent = array{}
    var LastResult : ?end_result = false

    OnBegin<override>()<suspends>:void =
        set EnterTime = GetSimulationElapsedTime()

    # 撃破の通知から呼ぶ
    OnEliminationNotified(Agent:agent):void =
        if (not EliminatedAgents.Find[Agent]):
            set EliminatedAgents += array{Agent}
        CheckEnd()

    # 退出から呼ぶ
    OnParticipantLeft(Agent:agent):void =
        set Participants = for (P : Participants, P <> Agent) { P }
        CheckEnd()

    CheckEnd():void =
        if (GetSimulationElapsedTime() - EnterTime < EnterGraceSeconds):
            return
        Alive := for (P : Participants, not EliminatedAgents.Find[P]) { P }
        if (Alive.Length = 0):
            if (Participants.Length > 0):
                End(end_result.GameOver)
            else:
                End(end_result.Aborted)

    End(Result:end_result):void =
        set LastResult = option{Result}
```

### 6. 報酬の抜け道を塞ぐ
- 勝敗が付いた終了（Cleared / GameOver）だけを 1 プレイ成立とし、Aborted では付与しない（入退室を繰り返して低ラウンド報酬を稼ぐのを防ぐ）。
- プレイ中の途中退出は「抜けた時点のラウンド」で報酬を渡すが、開始前カウント中の退出には何も渡さない。
- 途中退出で付与済みの人は、終了時の結果から除外して二重付与を防ぐ。
- 報酬帯は「条件を満たす帯のうち MinRound 最大」で選び、エディタ上の並び順に依存させない。

### 7. 開始カウントダウンは人数変化と race
- `Sleep(ReadyTime)` ではなく 1 秒刻みで残りを通知するループにし、人数変化イベントと race。最小人数を割ったら止め、戻ったら最初から数え直す。race を抜けたら表示を消す通知を必ず送る。
- 待機完了と入退室が同時に起きる場合に備え、`Start()` の中でも条件を再確認する。

### 8. 撃破通知の確定は「待ち時間」ではなく「こちらが起こしたリスポーンの印」で見分ける（片側だけ確認（v43.10））
- クラス変更や `Respawn` でも撃破に見える通知が来る。通知の瞬間に「生存 0 なら終了」とすると誤ってゲームオーバーになる。
- 「1.5 秒 / 6 秒待って倒れたままなら確定」は両方向に外れた。クラス変更のリスポーンは最大 6.5 秒かかって誤判定し、逆に「撃破後に約 5 秒で自動復帰する」島設定では撃破が確定せず、ゲームが終わらなくなった。
- 最終形: クラス変更・出し直しを起こす側が、直前に「リスポーン予定」の印（時刻）を付ける。撃破通知のとき、直近 3 秒以内の印があれば復帰を待ち（最大 20 秒）、無ければすぐ確定する。待ちの上限は余裕を持たせる（回線の悪い端末ではクラス付け替えのリスポーンが 10 秒を超えた）。

印はクラスの中に持つ。型チェック済み・v44.00。`AwaitRespawn` と `ConfirmElimination` は自前で実装する場所を示す仮の中身。

```verse
using { /Verse.org/Simulation }

planned_respawn_tracker := class:
    var RespawnMarks<private>:[agent]float = map{}

    # 出し直しを起こす側が、Respawn やクラス変更の直前に呼ぶ
    MarkPlannedRespawn(Agent:agent):void =
        if (set RespawnMarks[Agent] = GetSimulationElapsedTime()) {}

    # 撃破の通知を受けたとき（suspends の文脈から呼ぶ）
    OnEliminationNotified(Agent:agent)<suspends>:void =
        if (Marked := RespawnMarks[Agent], GetSimulationElapsedTime() - Marked <= 3.0):
            Returned := race:
                block:
                    AwaitRespawn(Agent)
                    true
                block:
                    Sleep(20.0)
                    false
            if (not Returned?):
                ConfirmElimination(Agent)
        else:
            ConfirmElimination(Agent)

    AwaitRespawn(Agent:agent)<suspends>:void = Sleep(0.0)   # 自前で実装する（復帰の通知を待つ）
    ConfirmElimination(Agent:agent):void = {}               # 自前で実装する（撃破を確定する）
```

### 9. ラウンド切り替え直前の「まとめ撃破」を次のラウンドに数えない（片側だけ確認（v43.10））
- まとめて倒した敵の撃破通知が、切り替わった後のラウンドの目標数にも加算され、1 → 4 のように一気にラウンドが進んだ。
- ラウンドごとに数える対象を区切る（ラウンド番号や世代番号を記録し、前のラウンドの敵・通知は無視する。[02_SceneGraphDesign/ConcurrencyGuards](../02_SceneGraphDesign/ConcurrencyGuards.md) の 1）。

### 10. ダウンは状態として追わず、要る瞬間にその場で調べる
ビルドで確認（v43.10）。実機の動きは未検証。
- ダウンのイベントを購読して一覧を持つ作りは不具合が多かった。人数は「最終撃破」の通知を主軸に数え、ダウンについては「ラウンドクリア時にその場でダウン中の人を調べて蘇生する」形にした。
- イベントを全部消すと、蘇生のような必要な処理まで消える。消す前に、そのイベントが担っていた処理を一覧にする。

### 11. 「撃破に見える通知」を生む設定を、レベルの実値で確かめる
未検証（コードと設定からの推定。実機で再現していない）。
- 残り 1 人の状態で、ラウンドの調整処理が「最後の 1 人」用のクラスへ切り替え → クラスセレクターの「切り替えでプレイヤーをリスポーン」がオン → 撃破の通知 → 撃破の記録が最後の 1 人も非アクティブにして → アクティブ 0 人でゲームオーバー、という連鎖が起きうる。入場直後の約 3.5 秒の猶予だけでは防げない。
- 過去の記録ではこの設定が「オフ」で、コードもその前提だったが、実際のレベルではオンだった。デバイス設定は、記録ではなくレベルから実値を読む（[ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md) の 2）。
- 「撃破された人」を複数の component が別々の条件で持つと、ラウンドの間の撃破が片方でしか数えられず、離脱ボタンが出ない、といったずれが出る。判定を 1 か所に集約する（[PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md) の 7）。
- 入場時の 2 回のリスポーン（初期化のクラス変更と遅延 Respawn）が撃破通知として届き、1 人プレイが開始直後にゲームオーバーになる例も同じ型。片側だけ確認（コードの読み取り。実機では見ていない）。

### 12. 生存者の移動に Respawn を使わない。Class Selector の「切り替えでリスポーン」とコードの期待はセットで変える（片側だけ確認（v43.10）: コード追跡とデバイス設定。実機では見ていない）
- `agent.Respawn` はリスポーンの通知を発火し、購読側には「撃破」「中断」として届いて退出扱いなどに広がる。観戦の仕組みを廃止した後も入るたびに Respawn していたため、「その機能に参加すると撃破される」状態になっていた。
- 直し方（4 点を同時に入れる）: (1) 生存者は Teleport で移す（共通の移動入口を通す。椅子に座っていれば先に降ろす → [TeleportAndStasis](TeleportAndStasis.md)）、(2) キャラクターが無い人だけ Respawn（4）、(3) Class Selector の「切り替えでリスポーン」をデバイス側でも OFF、(4) コード側の「この後リスポーンする」印（8）を外す。**デバイス設定とコードは必ずセットで変える**。片方だけだと、戦闘中の人が退出扱いになる、または起きないリスポーンの印が残る。
- 起きないリスポーンの印を付けると、印の有効時間（例 20 秒）の間「リスポーン待ち」になり、入場の移動が最大 8 秒待たされ、その間の本物の撃破を取り違える。印はデバイスの実際の設定（11 のとおりレベルの実値）と一致させる。
- UI を `OnRespawned` で閉じる作り（ロード画面など）は、Respawn を減らすと閉じるきっかけが変わる。表示時間で閉じる作りにし、移動の瞬間が画面の終わりと重ならないよう「出現待ち + 1 秒」ほど画面を長くした。

## アンチパターン
- 入場・場所移動のたびに生存者を `Respawn` する（撃破・中断として購読者に届く）。
- Class Selector の「切り替えでリスポーン」だけを OFF にして、コードの「リスポーン予定」の印を残す（またはその逆）。
- `TeamMemberSpawnedEvent` をそのままリスポーン扱いにする。
- 撃破判定を複数の機能に分散させる（判定が機能 A 側とサバイバル用の別機能に分かれていて、退出した最終撃破者が数に残った例がある）。
- 観戦者を Teleport で戻そうとする／生存者まで Respawn する。
- 撃破通知の確定を固定の待ち時間で決める（短いとクラス変更で誤判定、長いと自動復帰の島で終わらない）。

## 関連
- [TeleportAndStasis](TeleportAndStasis.md)
- [PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
- [02_SceneGraphDesign/ConcurrencyGuards](../02_SceneGraphDesign/ConcurrencyGuards.md)
