# button_device

> 要約: プレイヤーが近づいて操作すると、押した人を知らせてくれるボタンです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
宝箱、お店、開始ボタンのように、プレイヤーが自分の意思で起こす操作に使います。似たデバイスとは、次のように選び分けます。

| やりたいこと | 使うデバイス |
| --- | --- |
| 押した人に何かをする | `button_device` |
| 踏んだだけで反応させる | [trigger_device](../trigger_device/README.md) |
| オンとオフを覚えておく | [switch_device](../switch_device/README.md) |
| 決まったアイテムを持つ人だけが押せる | [conditional_button_device](../conditional_button_device/README.md) |

## 使い方
`InteractedWithEvent`をサブスクライブすると、押した人の`agent`が届きます。次の例は、1.5秒の長押しで補給品を渡し、3回で品切れになる補給箱です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

supply_box_device := class(creative_device):

    @editable
    BoxButton:button_device = button_device{}

    @editable
    Granter:item_granter_device = item_granter_device{}

    @editable
    HoldSeconds:float = 1.5

    @editable
    StockCount:int = 3

    PromptText<localizes>:message = "補給品を受け取る"

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        BoxButton.SetInteractionText(PromptText)
        BoxButton.SetInteractionTime(HoldSeconds)
        BoxButton.SetMaxTriggerCount(StockCount)
        set Subscriptions = array{BoxButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    # Agent は最後まで押した人
    OnPressed(Agent:agent):void =
        Granter.GrantItem(Agent)
```

回数を数える変数は要りません。`SetMaxTriggerCount`で上限を決めておけば、使い切った時点でボタンの方が無効になります。ただし、上限は全員で1つです。1人1回のように人ごとに数えたい場合は、`[agent]int`のmapで数えます。

イベントが届くのは、決めた秒数を押し終えたときです。途中で離した人の分は届きません。

### 1つずつ順番に処理したいとき
押したあとに時間のかかる処理が続くなら、サブスクライブではなく`Await`のループで待ちます。

```verse
# OnBegin の中
loop:
    Agent := BoxButton.InteractedWithEvent.Await()
    BoxButton.Disable()
    PlayOpening(Agent)   # 時間のかかる <suspends> の関数
    BoxButton.Enable()
```

`Await`は1回分の操作を待つだけなので、処理の途中で押されても、同じ処理が重なって走ることはありません。その間に押された分は届かないため、押せないことが見て分かるように`Disable`しておきます。サブスクライブで受ける形では、押されるたびに関数が呼ばれるので、重ねて動いて困る処理は自分で止める必要があります。

### どのボタンが押されたかを知りたいとき
イベントが渡すのは押した人だけで、どのボタンかは分かりません。ボタンを並べるときは、番号や値段を持つクラスをボタンの数だけ作り、そのクラスの関数をサブスクライブします（[投票のサンプル](../../../uefn/06_Samples/VoteSelect.md)）。

## 動きと注意点
- 押せる回数の`0`は「無制限」で、「もう押せない」ではありません。無制限のときは`GetTriggerCountRemaining`も`0`を返すので、「残り0なら品切れ」という判定は、上限を設定したボタンにだけ使います。
- 上限に負の数を渡すと、v44.00では`0`、つまり無制限になりました。計算で出した回数を渡す場合は、1より小さくならないようにしておきましょう。
- 操作の案内に出る文は64文字までです。`string`は渡せないので、`<localizes>`を付けた`message`を用意します。
- 押す秒数は`0.0`ですぐに反応します。負の数を渡しても`0.0`になりました（v44.00）。

## 宣言
```verse
# Used to create a button which can trigger other devices when an agent interacts with it.
button_device<public> := class<concrete><final>(creative_device_base):
    # Signaled when an `agent` successfully interacts with the button for `GetInteractionTime` seconds.
    # Sends the `agent` that interacted with the button.
    InteractedWithEvent<public>:listenable(agent) = external {}

    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Sets the text that displays when an `agent` is close to this button and looks at it. `Text` is limited to `64` characters.
    SetInteractionText<public>(Text:message):void = external {}

    # Sets the duration of the interaction required to activate this device (in seconds).
    SetInteractionTime<public>(Time:float):void = external {}

    # Returns the duration of the interaction required to activate this device (in seconds).
    GetInteractionTime<public>()<transacts>:float = external {}

    # Sets the maximum amount of times this button can be interacted with before it will be disabled.
    #  * `MaxCount` must be between `0` and `10000`.
    #  * `0` indicates no limit on trigger count.
    SetMaxTriggerCount<public>(MaxCount:int):void = external {}

    # Returns the maximum amount of times this button can be interacted with before it will be disabled.
    #  * `GetTriggerMaxCount` will be between `0` and `10000`.
    #  * `0` indicates no limit on trigger count.
    GetMaxTriggerCount<public>()<transacts>:int = external {}

    # Returns the number of times that this button can still be interacted with before it will be disabled. Will return `0` if `GetMaxTriggerCount` is unlimited.
    GetTriggerCountRemaining<public>()<transacts>:int = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `InteractedWithEvent` | `listenable(agent)` | 決めた秒数を押し終えたときに届く。押した人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 押せるようにする。 |
| `Disable` | 押せないようにする。 |
| `SetInteractionText` | 近づいて見たときに出る文を設定する（64文字まで）。 |
| `SetInteractionTime` | 押し続ける秒数を設定する。 |
| `GetInteractionTime` | 押し続ける秒数を返す。 |
| `SetMaxTriggerCount` | 無効になるまでに押せる回数を設定する（0〜10000、`0`は無制限）。 |
| `GetMaxTriggerCount` | 無効になるまでに押せる回数を返す（`0`は無制限）。 |
| `GetTriggerCountRemaining` | あと何回押せるかを返す。無制限なら`0`。 |

## 関連
- [コインを払ってアイテムを買う](../../../uefn/06_Samples/ItemShop.md)
- [入力・インタラクトのデバイスとcomponent](../../../uefn/04_Gameplay_Platform/InputAndInteractionDevices.md)
- [ボタンの文字と長押し（learn.gorosuke.net）](https://learn.gorosuke.net/device/signal/button/)
