# grind_rail_device

> 要約: プレイヤーが乗って滑れるレールです。滑り始めと終わりが分かり、色もVerseから変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
高い場所や離れた足場を、線でつないで滑らせたいときに使います。ツタの見た目にしたいなら[vine_rail_device](../vine_rail_device/README.md)です。関数とイベントは、色を変える`SetRailColor`が無いことを除いて同じです。

## 使い方
次の例は、誰かが滑っている間だけレールの色を変え、使用中だと遠くからでも分かるようにします。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

rail_in_use_device := class(creative_device):

    @editable
    Rail:grind_rail_device = grind_rail_device{}

    # いま滑っている人
    var Riders:[]agent = array{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        Rail.SetRailColor(NamedColors.Green)
        set Subscriptions = array:
            Rail.StartedGrindingEvent.Subscribe(OnStarted)
            Rail.EndedGrindingEvent.Subscribe(OnEnded)
            # 滑ったまま島を抜けた人も外す
            GetPlayspace().PlayerRemovedEvent().Subscribe(OnEnded)

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnStarted(Agent:agent):void =
        set Riders += array{Agent}
        Rail.SetRailColor(NamedColors.Red)

    OnEnded(Agent:agent):void =
        set Riders = Riders.RemoveAllElements(Agent)
        if (Riders.Length = 0):
            Rail.SetRailColor(NamedColors.Green)
```

何人も同時に乗れるように、乗っている人の一覧で判定しています。1人が降りただけで色を戻すと、残った人がいるのに空いて見えてしまいます。

色を変えられるのは、「ビジュアルスタイル」（*Visual Style*）がデフォルトの「標準」（*Standard*）のときです。

## 動きと注意点
- `Hide`で消えるのは見た目だけです。有効なままなら、見えないレールにも乗れます。使わせたくないときは`Disable`も呼びます。隠れたレールを出す仕掛けの例は[vine_rail_device](../vine_rail_device/README.md)にあります。
- `EndedGrindingEvent`は、滑り終えたときに届きます。digestのコメントには「滑り始めたとき」とありますが、`StartedGrindingEvent`と同じ文が入った書き間違いです。

## 宣言
```verse
# Used to create customizable Grind Rails.
grind_rail_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device, letting players grind on the rail.
    Enable<public>():void = external {}

    # Disables this device, preventing players from grinding on the rail.
    Disable<public>():void = external {}

    # Sets the color of the Grind Rail.
    SetRailColor<public>(Color:color):void = external {}

    # Hides the track. Players can still grind on the track if it is enabled.
    Hide<public>():void = external {}

    # Make this track visible.
    Show<public>():void = external {}

    # Signaled when an `agent` starts grinding on this `grind_rail_device`.
    StartedGrindingEvent<public>:listenable(agent) = external {}

    # Signaled when an `agent` starts grinding on this `grind_rail_device`.
    EndedGrindingEvent<public>:listenable(agent) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `StartedGrindingEvent` | `listenable(agent)` | 滑り始めた人を渡す。 |
| `EndedGrindingEvent` | `listenable(agent)` | 滑り終えた人を渡す。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | レールに乗れるようにする。 |
| `Disable` | レールに乗れないようにする。 |
| `SetRailColor` | レールの色を変える。 |
| `Hide` | レールを見えなくする。有効なら乗れるまま。 |
| `Show` | レールを見えるようにする。 |
