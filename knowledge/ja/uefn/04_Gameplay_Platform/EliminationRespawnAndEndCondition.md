# 撃破・リスポーン・観戦と終了判定

> 要約: リスポーンしたらカメラが追わなくなった、開始直後にGameOverになる、観戦者が戻せない、というときの判定と対処をまとめました。クラス変更や`Respawn`が「撃破」として届く問題も扱います。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（節ごとの内訳は「確認したこと」。`Respawn(transform)` の多重定義は v44.00 の digest の宣言）。v44.10 で見たのはリスポーン時の entity の扱い（冒頭と 3・4 節の該当する所）だけで、ほかは v43 系まで

## こんなところでつまずきます

サバイバル系やラウンド制のゲームを作っていると、撃破やリスポーンまわりでつまずくことがあります。

まず、Team Settings & Inventoryの`TeamMemberSpawnedEvent`は初回スポーンでも呼び出されるので、リスポーンと区別できません。

また、リスポーンするとキャラクターのentityが作り直されます。そのため、カメラのTargetEntityや付けた子・componentは、古いentityに残ってしまいます。一方で`fort_character`は同じモノのままで、`EliminatedEvent`の購読も続きました。v43系では、ラウンド開始時のEliminated購読が古いキャラに残った記録があります。条件の違いは、UEFNではまだ確認していません。

入場時のクラス変更（内部でRespawn）や手動リスポーンも「撃破」として届きます。実際に、ソロで開始直後にGameOverになりました。

それから、「撃破者数 >= 参加者数」で比べると、退出者が片方のリストだけに残るため誤判定します。

## 直し方

### 1. イベントの使い分け

| 判定 | 使うもの | 注意 |
|---|---|---|
| ダウン表示 | `down_but_not_out_device.AgentDownedEvent` / `AgentRevivedEvent` | ダウンだけではゲームオーバーにしません |
| 最終撃破 | `team_settings_and_inventory_device.TeamMemberEliminatedEvent` | DBNO猶予後の最終撃破で発火します（ダウンでは来ません） |
| リスポーン | `TeamMemberSpawnedEvent`の2回目以降 | 初回スポーンも来ます |

判定はプレイヤー管理側で1回だけ行い、`eliminated` / `respawned`として全体に配ります。UI・カメラ・アニメ・状態タグの後片付けは、この通知でまとめて行います。

DBNOを絡めた場合にイベントがどの順で発火するかは、UEFNではまだ確認していません。

### 2. 初回スポーンの区別は自前の集合で行い、購読の遅れに注意

同じラウンドで一度スポーンしたプレイヤーの集合を持っておき、2回目以降だけをリスポーンとして配信します。

ここで注意したいのが購読の遅れです。デバイスをタグ検索（最大2秒）してから`TeamMemberSpawnedEvent`を購読すると、その前の初回スポーンを取りこぼす可能性があります（まだ確認していません）。そうなると、初回と再スポーンの判定が1回ずれてしまいます。

そのため、初回判定はスポーンイベントに依存させないようにします。`GetPlayers()`の時点で「スポーン済み」として初期化しておきましょう。

### 3. リスポーン後は購読と参照を張り直す

`RespawnedEvent`で、カメラの追従対象と、キャラクターのentityに付けたモノや購読を、新しいentityへ張り直します。`fort_character`の購読を張り直す場合は、二重に届かないように古い方を必ず`Cancel`してください。

もし復帰したかどうかを「`fort_character`が前と違うか」で比べると、同じ値が返るので気づけません。`IsActive[]`が一度失敗したかで見ます。

新しいキャラはすぐ有効にならないことがあります。0.1秒間隔で最大10回など、回数を決めたリトライで取得してあげます。

所属の扱いにも気をつけてください。全体の「リスポーン通知」を受けた機能が退出と勘違いして、本人を別の場所へ戻す不具合がありました。所属は各機能が持つ自前の所属リストで判定し、リスポーン通知では外しません。撃破されてリスポーンした人も所属に残して、全滅判定の分母を変えないようにします。

### 4. 観戦中のプレイヤーはTeleportではなくRespawnで戻す

撃破後の観戦者は`fort_character`を持たないので、`TeleportTo`や`SetGlobalTransform`は効きません。`/Fortnite.com/FortPlayerUtilities`の`Agent.Respawn(Position, Rotation)`を使ってください。

`Agent.Respawn(RespawnTransform:(/Verse.org/SpatialMath:)transform)`という多重定義もあり、entityの`GetGlobalTransform()`をそのまま渡せます。ちなみに、倒れていない人に呼ぶと、キャラクターのentityは替わらずに移動だけしました。観戦中の人に呼んだ場合は、まだ確認していません。

ラウンドのリセットでは、「活動中はTeleport、観戦中はRespawn」と分けます。生存者までRespawnすると、所持品やHPが初期化されてしまいます。

Scene Graphのtransformは、`SpatialMath.FromTransform`などでUEのvector3やrotationに変換してから渡します。

### 5. 終了判定は「いまの参加者の中にアクティブな人がいるか」に一本化

判定するのは退出時と撃破時だけです。「撃破されて観戦中でない参加者」が0なら終了します。参加者が残っていればGameOver、誰もいなければAbortedです。撃破リストと参加者リストの長さを比べる書き方はしないでください。

入場直後（入場待ち時間＋猶予秒）は、撃破通知を数えません。クラス変更のためのRespawnや手動リスポーン（自滅扱い）が、撃破として届くためです。

もし最後の1人が観戦に落ちるとロジックが壊れる設計の場合は、`playerLives=0`（観戦に落ちない）クラスに切り替える手もあります。

（型チェック済み・v44.00）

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

呼び出し側は、撃破の通知で`OnEliminationNotified`を、退出で`OnParticipantLeft`を呼ぶだけで大丈夫です。どちらも中で`CheckEnd`を呼び、終了なら`End`に結果を渡します。

### 6. 報酬の抜け道を塞ぐ

1プレイ成立とするのは、勝敗が付いた終了（Cleared / GameOver）だけです。Abortedでは付与しません。これで、入退室を繰り返して低ラウンド報酬を稼がれるのを防げます。

プレイ中の途中退出には、抜けた時点のラウンドで報酬を渡します。ただし、開始前のカウント中の退出には何も渡しません。途中退出で付与済みの人は、終了時の結果から除外して二重付与を防ぎます。

報酬帯は「条件を満たす帯のうちMinRoundが最大のモノ」で選びます。エディタ上の並び順に依存しないようにするためです。

### 7. 開始カウントダウンは人数変化とrace

`Sleep(ReadyTime)`で待つ代わりに、1秒刻みで残りを通知するループにして、人数変化イベントとraceします。最小人数を割ったら止め、戻ったら最初から数え直します。raceを抜けたら、表示を消す通知を必ず送ってください。

待機の完了と入退室が同時に起きることもあるので、`Start()`の中でも条件を再確認します。

### 8. 撃破通知の確定は「待ち時間」ではなく「こちらが起こしたリスポーンの印」で見分ける

クラス変更や`Respawn`でも、撃破に見える通知が来ます。そのため、通知の瞬間に「生存0なら終了」とすると、誤ってゲームオーバーになります。

「少し待って倒れたままなら確定」という方法も試しましたが、1.5秒や6秒の固定の待ちでは両方向に外れました。クラス変更のリスポーンは最大6.5秒かかって、誤判定しました。逆に、撃破後約5秒で自動復帰する島設定では撃破が確定せず、ゲームが終わらなくなりました。

最終的には、次の形にしています。

1. クラス変更や出し直しを起こす側が、直前に「リスポーン予定」の印（時刻）を付ける。
2. 撃破通知のとき、直近3秒以内の印があれば復帰を待つ（最大20秒）。
3. 印が無ければ、すぐ撃破を確定する。

待ちの上限には余裕を持たせてください。回線の悪い端末では、クラス付け替えのリスポーンが10秒を超えました。

（型チェック済み・v44.00）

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

印はクラスの中に持っています。`AwaitRespawn`と`ConfirmElimination`は仮の中身なので、自分で実装してください。

### 9. ラウンド切り替え直前の「まとめ撃破」を次のラウンドに数えない

敵をまとめて倒すと、撃破通知が切り替わった後のラウンドの目標数にも足されることがあります。実際に、1から4へ一気にラウンドが進みました。

ラウンドごとに数える対象を区切りましょう。ラウンド番号や世代番号を記録しておき、前のラウンドの敵や通知は無視します（[02_SceneGraphDesign/ConcurrencyGuards](../02_SceneGraphDesign/ConcurrencyGuards.md)の1）。

### 10. ダウンは状態として追わず、要る瞬間にその場で調べる

ダウンのイベントを購読して一覧を持つ作りは、不具合が多かったです。そこで、人数は「最終撃破」の通知を主軸に数え、ダウンはラウンドクリア時にその場で調べて蘇生する形にしました。実機の動きは、まだ確認していません。

ただし、イベントを全部消すと、蘇生のような必要な処理まで消えてしまいます。消す前に、そのイベントが担っていた処理を一覧にしましょう。

### 11. 「撃破に見える通知」を生む設定を、レベルの実値で確かめる

残り1人の状態では、次のような連鎖が起きる可能性があります。コードと設定からの推定で、実機では再現していません。

1. ラウンドの調整処理が、「最後の1人」用のクラスへ切り替える。
2. クラスセレクターの「切り替えでプレイヤーをリスポーン」がオンなので、撃破の通知が来る。
3. 撃破の記録が、最後の1人も非アクティブにする。
4. アクティブ0人でゲームオーバーになる。

入場直後の約3.5秒の猶予だけでは、これは防げません。過去の記録ではこの設定が「オフ」で、コードもその前提でしたが、実際のレベルではオンでした。デバイス設定は、記録を信じずにレベルから実値を読んでください（[ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)の2）。

また、「撃破された人」を複数のcomponentが別々の条件で持つと、ずれが出ます。例えば、ラウンドの間の撃破が片方でしか数えられず、離脱ボタンが出ない、といったことです。判定は1か所にまとめましょう（[PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)の7）。

入場時の2回のリスポーン（初期化のクラス変更と遅延Respawn）が撃破通知になり、1人プレイが開始直後に終わる例も同じ型です。こちらはコードの読み取りだけで、実機では見ていません。

### 12. 生存者の移動にRespawnを使わない。Class Selectorの「切り替えでリスポーン」とコードの期待はセットで変える

この節はコードの追跡とデバイス設定で確認した内容で、実機では見ていません。`agent.Respawn`はリスポーンの通知を発火します。購読している側には「撃破」や「中断」として届き、退出扱いなどに広がります。ある機能では、観戦の仕組みをやめた後も参加のたびにRespawnしていたため、「その機能に参加すると撃破される」状態になっていました。

直すときは、次の4点を同時に入れます。

1. 生存者はTeleportで移す。共通の移動入口を通し、椅子に座っていれば先に降ろす（[TeleportAndStasis](TeleportAndStasis.md)）。
2. キャラクターが無い人だけRespawnする（4）。
3. Class Selectorの「切り替えでリスポーン」を、デバイス側でもOFFにする。
4. コード側の「この後リスポーンする」印（8）を外す。

**デバイス設定とコードは必ずセットで変えてください**。片方だけだと、戦闘中の人が退出扱いになったり、起きないリスポーンの印が残ったりします。

起きないリスポーンの印を付けると、印の有効時間（例えば20秒）の間「リスポーン待ち」になります。入場の移動が最大8秒待たされ、その間の本物の撃破を取り違えます。印はデバイスの実際の設定（11のとおりレベルの実値）と合わせましょう。

もう一つ、UIを`OnRespawned`で閉じる作り（ロード画面など）は、Respawnを減らすと閉じるきっかけが変わります。そのため表示時間で閉じる作りにし、移動の瞬間が画面の終わりと重ならないように「出現待ち + 1秒」ほど長くしました。

### 13. 撃破の直後に呼んだ`Respawn`は、指定した位置に出ないことがある

撃破された瞬間に`Agent.Respawn(Position, Rotation)`を呼ぶと、指定した位置ではなくスポーンパッドなどに出た、という報告があります（まだ確認していません）。`Sleep(0.0)`か0.1秒ほど待ってから呼んでください。

デバイスだけで組むときも同じです。撃破マネージャー → トリガー（遅延0.01秒）→ プレイヤースポナー、と1段挟むとうまくいったという報告があります。

### 14. ダウンとリスポーンのデバイス設定

**1人でもダウンさせる**: `down_but_not_out_device`は、既定では味方がいないとダウンになりません。「最後の一人モード」をオンにすると、味方がいなくてもダウンします。開始時に何も表示されないのは正常です。ここはまだ確認していません。

**プレイヤースポナーから出す**: `player_spawner_device.SpawnPlayer(Player)`は、そのスポナーが本人に使えないと、別の有効なスポナーから出ます。1つも無ければスカイダイブで出ます。生きている人に呼んだときの動きは、デバイスの`ShouldRespawnAlivePlayers`の設定で決まります。

リスポーン回数を使い切った後の表示に「暗転」を選ぶと、画面は真っ暗なまま進みません。復帰の処理を自分で組むときだけ選んでください。こちらも未検証です。

## やってしまいがちなこと

入場や場所の移動のたびに生存者を`Respawn`すると、撃破や中断として購読者に届きます。観戦者はTeleportでは戻せないので、Respawnするのは観戦者だけにしましょう。

Class Selectorの「切り替えでリスポーン」とコードの「リスポーン予定」の印は、片方だけを外さないでください。`TeamMemberSpawnedEvent`をそのままリスポーン扱いにするのも避けます。

撃破判定は複数の機能に分散させないでください。判定が機能A側とサバイバル用の別機能に分かれていて、退出した最終撃破者が数に残った例があります。

撃破通知の確定を固定の待ち時間で決めると、短ければクラス変更で誤判定し、長ければ自動復帰の島で終わりません。

## 確認したこと
- 片側だけ確認（v44.10実機、1人）: リスポーン後も`fort_character`は同じモノで`EliminatedEvent`の購読が続くこと、比較では復帰に気づけないこと、倒れていない人への`Respawn`は移動だけになること。
- ビルドで確認（v43.00）: 1のイベント構成。実機での発火順は未検証です。
- digestの宣言・説明（v44.00）: `Respawn(transform)`の多重定義と、`SpawnPlayer`の動き。
- 片側だけ確認（v43.10）: 8、9。12はコード追跡とデバイス設定だけで、実機では見ていません。
- ビルドで確認（v43.10）: 10のダウンの扱い。実機の動きは未検証です。
- 未検証: 2の購読の遅れ、11の連鎖、13、14の「最後の一人モード」と「暗転」。
- 片側だけ確認（コードの読み取り）: 11の、入場時の2回のリスポーンの例。

## 関連
- [TeleportAndStasis](TeleportAndStasis.md)
- [PlayerStateAndZoneMembership](PlayerStateAndZoneMembership.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
- [02_SceneGraphDesign/ConcurrencyGuards](../02_SceneGraphDesign/ConcurrencyGuards.md)
