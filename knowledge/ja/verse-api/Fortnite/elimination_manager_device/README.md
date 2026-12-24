# elimination_manager_device

> 要約: プレイヤーなどが倒されたときにアイテムを落とし、倒した人と倒された人を別々のイベントで知らせるデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
「倒すと弾薬が落ちる」のような報酬に使います。落とす品と、対象にする撃破の条件は詳細パネルで決めます。

アイテムは要らず、キャラクター1人ずつの撃破を細かく調べたいなら、[EliminatedEvent](../fort_character/EliminatedEvent.md)をサブスクライブします。

## 使い方
イベントは2つあり、名前が似ています。`EliminatedEvent`は倒された人、`EliminationEvent`は倒した人を渡します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

elimination_notice_device := class(creative_device):

    @editable
    EliminationManager:elimination_manager_device = elimination_manager_device{}

    @editable
    MessageDevice:hud_message_device = hud_message_device{}

    EliminatorText<localizes>:message = "倒した！"
    EliminatedText<localizes>:message = "倒された…"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array:
            EliminationManager.EliminationEvent.Subscribe(OnElimination)
            EliminationManager.EliminatedEvent.Subscribe(OnEliminated)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnElimination(MaybeEliminator:?agent):void =
        if (Eliminator := MaybeEliminator?):
            MessageDevice.Show(Eliminator, EliminatorText, ?DisplayTime := 2.0)

    OnEliminated(Eliminated:agent):void =
        MessageDevice.Show(Eliminated, EliminatedText, ?DisplayTime := 2.0)
```

倒した人の方は`?agent`です。プレイヤー以外に倒された場合は相手がいないので、空（`false`）になります。得点や報酬は、`?`で取り出せたときだけ渡します。

落ちたアイテムが拾われたかどうかは、親の[base_item_spawner_device](../base_item_spawner_device/README.md)にある`ItemPickedUpEvent`で分かります。

## 宣言
```verse
# Used to spawn items when an `agent` or specified target is eliminated.
elimination_manager_device<public> := class<concrete><final>(base_item_spawner_device):
    # Signaled when a qualifying elimination occurs.
    # Sends the eliminated `agent`.
    EliminatedEvent<public>:listenable(agent) = external {}

    # Signaled when a qualifying elimination occurs.
    # Sends the eliminator `agent`. If the eliminator is a non-agent then `false` is returned.
    EliminationEvent<public>:listenable(?agent) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `EliminatedEvent` | `listenable(agent)` | 対象の撃破が起きたときに届く。倒された人を渡す。 |
| `EliminationEvent` | `listenable(?agent)` | 対象の撃破が起きたときに届く。倒した人を渡し、`agent`以外なら空（`false`）。 |

## 関連
- [倒した数の連続ボーナス](../../../uefn/06_Samples/EliminationStreak.md)
