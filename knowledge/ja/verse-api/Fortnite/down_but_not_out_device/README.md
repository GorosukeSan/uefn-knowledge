# down_but_not_out_device

> 要約: 倒されてから脱落するまでの間の「ダウン」を扱うデバイスです。ダウン・蘇生・担ぎ上げを知らせ、Verseからダウンさせたり起こしたりもできます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
協力して戦う島で、ダウンした仲間を知らせる、区切りで全員を起こす、といった処理に使います。這う速さや蘇生にかかる秒数を細かく変えたいときは、キャラクターの[fort_down_but_not_out_component](../fort_down_but_not_out_component/README.md)を使います。

## 使い方
次の例は、ダウンした人が出たら全員に知らせ、ウェーブを乗り切ったら全員を起こします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

rescue_support_device := class(creative_device):

    @editable
    DownState:down_but_not_out_device = down_but_not_out_device{}

    @editable
    WaveClearedTrigger:trigger_device = trigger_device{}

    @editable
    HUDMessage:hud_message_device = hud_message_device{}

    DownedText<localizes>:message = "仲間がダウンしました"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            DownState.AgentDownedEvent.Subscribe(OnDowned)
            WaveClearedTrigger.TriggeredEvent.Subscribe(OnWaveCleared)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnDowned(Agent:agent):void =
        HUDMessage.Show(DownedText)

    OnWaveCleared(MaybeAgent:?agent):void =
        for (Player : GetPlayspace().GetPlayers()):
            DownState.Revive(Player)
```

`Revive`はダウンしている人だけを起こすので、ダウンしていない人が混じっていても、選び分けずに全員へ呼べます。逆に、脱落してしまった人は戻せません。そちらはリスポーンの仕事です（[撃破とリスポーン](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)）。

### ダウンと脱落を分けて数える
`AgentDownedEvent`が届いた時点では、まだ助かる可能性があります。全滅の判定に使うと早すぎるので、脱落は[team_settings_and_inventory_device](../team_settings_and_inventory_device/README.md)の`TeamMemberEliminatedEvent`で数えます。

## 動きと注意点
- デフォルトでは、味方がいないとダウンにならず、そのまま倒されます。1人でもダウンさせるには、「最後の一人モード」（*Last Man Standing Mode*）を「はい」にします（2024年7月に試した内容です）。1人でテストして`AgentDownedEvent`が届かないときは、ここを見てください。
- ダウンを使うには、島にチームの設定が要ります。それでもダウンしないときは、「ダウン状態有効」（*DBNO Enabled*）を見ます。デフォルトは「上書きしない」なので、このデバイスで確実に使えるようにするなら「はい」にします。
- `ShakeDownEvent`は仕掛けた人、`ShakenDownEvent`は受けた人を渡します。名前が似ているので、取り違えに気をつけてください。

## 宣言
```verse
# Used to customize (or prevent) the 'down but not out' player state between 'healthy' and 'removed from game'.
down_but_not_out_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` is set to the `down but not out` player state.
    # Sends the `agent` that was downed.
    AgentDownedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in the `down but not out` player state is picked up.
    # Sends the `agent` that was picked up.
    AgentPickedUpEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in the `down but not out` player state is dropped.
    # Sends the `agent` that was dropped.
    AgentDroppedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in the `down but not out` player state is thrown.
    # Sends the `agent` that was thrown.
    AgentThrownEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` in the `down but not out` player state is revived.
    # Sends the `agent` that was revived.
    AgentRevivedEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` is the aggressor of a shake down.
    # Sends the `agent` that is the aggressor.
    ShakeDownEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` is the victim of a shake down.
    # Sends the `agent` that is the victim.
    ShakenDownEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets the `Agent` to the `down but not out` player state.
    Down<public>(Agent:agent):void = external {}

    # Sets the `Agent` to the `healthy` player state if they are in the `down but not out` player state.
    Revive<public>(Agent:agent):void = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `AgentDownedEvent` | `listenable(agent)` | ダウンしたときに届く。その人を渡す。 |
| `AgentRevivedEvent` | `listenable(agent)` | 蘇生されたときに届く。起こされた人を渡す。 |
| `AgentPickedUpEvent` | `listenable(agent)` | ダウン中に担ぎ上げられたときに届く。担がれた人を渡す。 |
| `AgentDroppedEvent` | `listenable(agent)` | ダウン中に降ろされたときに届く。降ろされた人を渡す。 |
| `AgentThrownEvent` | `listenable(agent)` | ダウン中に投げられたときに届く。投げられた人を渡す。 |
| `ShakeDownEvent` | `listenable(agent)` | シェイクダウンを仕掛けたときに届く。仕掛けた人を渡す。 |
| `ShakenDownEvent` | `listenable(agent)` | シェイクダウンを受けたときに届く。受けた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Down` | その人をダウンさせる。 |
| `Revive` | ダウンしている人を通常の状態に戻す。 |
| `Enable` | デバイスを有効にする。 |
| `Disable` | デバイスを無効にする。 |

## 関連
- [撃破・リスポーン・観戦と終了判定](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
- [fort_down_but_not_out_component](../fort_down_but_not_out_component/README.md)
