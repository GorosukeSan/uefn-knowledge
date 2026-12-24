# map_indicator_device

> 要約: ミニマップと全体マップに、目印や場所の名前を出すデバイスです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices`

## 使いどころ
お店や拠点のように、動かない場所を地図に載せたいときに使います。島の中で見える光の柱や、人に付ける目印との選び方は、[beacon_device](../beacon_device/README.md)の表にまとめています。地図の表示そのものをVerseで作るなら[MapVerseApi](../../../uefn/03_UI_Presentation/MapVerseApi.md)です。

## 使い方
`Enable`と`Disable`は、目印を全員に対して出し入れします。1人だけに道を教えたいときは、`ActivateObjectivePulse(Agent)`で、その人の位置からデバイスの方向を指すパルスを出します。次の例は、案内板を調べた人に10秒だけお店の方向を示します。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

shop_guide_device := class(creative_device):

    @editable
    SignButton:button_device = button_device{}

    # お店の場所に置いた目印
    @editable
    ShopIndicator:map_indicator_device = map_indicator_device{}

    @editable
    GuideSeconds:float = 10.0

    var Subscriptions:[]cancelable = array{}

    OnBegin<override>()<suspends>:void =
        set Subscriptions = array{SignButton.InteractedWithEvent.Subscribe(OnPressed)}

    OnEnd<override>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnPressed(Agent:agent):void =
        spawn{Guide(Agent)}

    Guide(Agent:agent)<suspends>:void =
        ShopIndicator.ActivateObjectivePulse(Agent)
        Sleep(GuideSeconds)
        ShopIndicator.DeactivateObjectivePulse(Agent)
```

パルスを出した人の分は、自分で`DeactivateObjectivePulse`を呼んで止めます。待つ処理が入るので、押した人ごとに`spawn`して、続けてほかの人が押しても案内できるようにしています。同じ人が案内の途中で押し直すと、最初に押してから10秒で消えます。

押した本人だけに見せるなら、エディタの「味方のプレイヤーに目標パルスを表示する」（*Show Objective Pulse to Friendly Players*）をオフにします。デフォルトではオンです。「発信者にのみ目標パルスを表示する」（*Show Objective Pulse to Instigator Only*）は、デフォルトのオンのままにします。

`Enable`と`Disable`で切り替えるなら、「店が開いている間だけ地図に載せる」といった使い方ができます。

## 宣言
```verse
# Used to create custom points of interest and markers on the minimap and overview map.
map_indicator_device<public> := class<concrete><final>(creative_device_base):
    # Enables this device.
    Enable<public>():void = external {}

    # Disables this device.
    Disable<public>():void = external {}

    # Activates an objective pulse at `Agent`'s location pointing toward this device.
    ActivateObjectivePulse<public>(Agent:agent):void = external {}

    # Deactivates the objective pulse at `Agent`'s location.
    DeactivateObjectivePulse<public>(Agent:agent):void = external {}
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Enable` | 目印を出す。 |
| `Disable` | 目印を消す。 |
| `ActivateObjectivePulse` | その人の位置から、このデバイスの方向を示すパルスを出す。 |
| `DeactivateObjectivePulse` | その人のパルスを止める。 |

## 関連
- [マップのVerse API](../../../uefn/03_UI_Presentation/MapVerseApi.md)
