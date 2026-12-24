# stat_powerup_device

> 要約: 拾った人のスタット（得点などの数値）を増やしたり減らしたりするパワーアップです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
拾うと得点が増えるコインや、取ると損をする罠のアイテムに使います。どのスタットを変えるかは詳細パネルで決めます。拾う物を見せる必要がないなら、スタットをコードから直接変える方が簡単です。

出す・消す、コードから直接付ける、といった共通の使い方は[powerup_device](../powerup_device/README.md)にあります。

## 使い方
宝箱を開けるたびに、増える量をランダムに決めて渡します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Random }
using { /Verse.org/Simulation }

treasure_chest_device := class(creative_device):

    @editable
    ChestButton:button_device = button_device{}

    @editable
    Treasure:stat_powerup_device = stat_powerup_device{}

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{ChestButton.InteractedWithEvent.Subscribe(OnOpened)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnOpened(Agent:agent):void =
        # 5・10・15 のどれか
        Treasure.SetMagnitude(5.0 * GetRandomInt(1, 3))
        Treasure.Pickup(Agent)
```

どのスタットを変えるかは、詳細パネルの*Stat To Apply*で選びます（デフォルトはスコア）。このデバイスは、置いたままだとゲームの開始時に島にも現れ、触れた人が直接拾えます。コードからだけ渡すなら、プレイヤーの手が届かない場所に置きます。

`SetMagnitude`に入れるのは、スタットに足し引きする量です。量を決めてから`Pickup`を呼びます。逆の順にすると、新しい量が使われるのは次に渡すときからです。

## 宣言
```verse
# Used to increase or decrease a stat for an `agent`.
stat_powerup_device<public> := class<concrete><final>(powerup_device):
    # Sets the *Magnitude* for this powerup, clamped to the Min and Max defined in the device.
    # Will not apply to any currently applied effects.
    # For the Stat Powerup, this is the value of the stat that the powerup will add or remove to a player that picks up the powerup.
    SetMagnitude<public>(Magnitude:float):void = external {}

    # Returns the current *Magnitude* for the powerup.
    # For the Stat Powerup, this is the value of the stat that the powerup will add or remove to a player that picks up the powerup.
    GetMagnitude<public>()<transacts>:float = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `SetMagnitude` | スタットに足し引きする量を決める。デバイスの上限と下限に収まり、付いている効果には反映されない。 |
| `GetMagnitude` | スタットに足し引きする量を返す。 |

## 関連
- [powerup_device](../powerup_device/README.md)
