# telekineticon_component

> 要約: 物を離れた所からつかんで持ち上げる道具のcomponentです。届く距離や、つかむ強さを変えられます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Items`

## 使いどころ
箱を運んで足場にするパズルや、物を投げ合う遊びに使います。道具のentityからこのcomponentを取り出して、値を変えたり、つかんだことを知ったりします。

## 使い方
重い物のように、ゆっくり付いてきて、引っかかると外れる設定にする例です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Items }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

heavy_grab_component := class<final_super>(component):

    OnSimulate<override>()<suspends>:void =
        if (Grabber := Entity.GetComponent[telekineticon_component]):
            set Grabber.HoldStiffness = 80.0
            set Grabber.BreakDistance = 150.0
            set Grabber.HoldPointType = telekineticon_hold_point.CenterOfMass
            loop:
                Grabber.GrabPropEvent.Await()
                race:
                    Grabber.DropPropEvent.Await()
                    block:
                        Grabber.BreakHoldPropEvent.Await()
                        Print("引っかかって外れた")
```

イベントで届くのは`creative_prop`です。パズルの箱だけに反応させたいなら、届いた物と比べます。

## 動きと注意点
何もつかんでいないと、`GetHeldProp[]`も`Drop[]`も失敗します（v44.00）。

最初の値は、届く距離750、つかむ強さ1250、外れる距離500でした（v44.00）。

`HoldStiffness`の目安は、1kgの物で、1なら地面を引きずる、10なら少し浮く、100ならゆれながら持つ、1000ならほぼ固定です。`Inf`にすると、ぶつかっても動きません。

`GrabRange`は、0や負の値だとつかめず、`Inf`だと島の中のどこでも届きます。`BreakDistance`は逆に、0だと何かに触れただけで落とし、`Inf`だと外れません。

## 宣言
```verse
telekineticon_component<native><public> := class<final_super>(component):
    @editable
    # The distance, in cm, objects can be grabbed. If `0.0`, `NaN`, or a negative value is provided, there is no range. If `Inf` is provided, any object in the playspace can be affected.
    var GrabRange<public>:float = external {}

    @editable
    # The distance in front of the grabbing agent, in cm, the physical prop is held, along the agent`s forward vector. If false, the object stays where it was grabbed relative to the agent`s position. If `0.0`, `NaN`, or a negative value is provided, the object is held at a distance of `0.0` cm. If `Inf` is provided, the object is held at a distance as far as can be supported.
    var StartingGrabDistance<public>:?float = external {}

    @editable
    # The current distance, in cm, from the grabbing agent to the physical prop, along the agent`s forward vector. If false, no physical prop is currently being held. If set to false and a prop is being held, the prop is dropped. If `0.0`, `NaN`, or a negative value is provided, the object is held at a distance of `0.0` cm. If `Inf` is provided, the object is held at a distance as far as can be supported.
    var CurrentHoldDistance<public>:?float = external {}

    @editable
    # Determines where on the object the object is grabbed.
    var HoldPointType<public>:telekineticon_hold_point = external {}

    @editable
    # Determines the object`s rotation when grabbed.
    var HoldOrientationType<public>:telekineticon_hold_orientation = external {}

    @editable
    # The strength of the acceleration, in cm/second^2, that holds the physical prop. With a 1kg prop - ~`1.0` would allow the object to be dragged on the ground when the player moves. ~`10.0` causes the object to be lifted off the ground when pointing upwards, but up to a distance. ~`100.0` holds the object with some wobble. ~`1000.0` stiffly holds the object with very little wobble If `0.0`, `NaN`, or a negative value is provided, the value is clamped to `0.0`. If `Inf` is provided, the hold is rigid and forces do not affect the object being held.
    var HoldStiffness<public>:float = external {}

    @editable
    # The hold breaks when an applied force pushes the object past this distance, in cm, from its hold position.  Larger values will allow the object to be pushed around and spring back to its hold position.  If `0.0`, `NaN`, or a negative value is provided, any physical interaction will cause the object to be dropped.  If `Inf` is provided, the hold on the object cannot be broken.
    var BreakDistance<public>:float = external {}

    # If the item has a grabbed object, drop it. Fails if no object is being grabbed.
    (/Fortnite.com/Items/telekineticon_component:)Drop<native><public>()<transacts><decides>:void

    # Get the current object being grabbed. Fails if no object is being grabbed.
    GetHeldProp<native><public>()<transacts><decides>:creative_prop

    # Called when an object is grabbed. Provides the held `creative_prop`.
    GrabPropEvent<native><final><public>:listenable(creative_prop) = external {}

    # Called when a grabbed object is dropped. Provides the dropped `creative_prop`.
    DropPropEvent<native><final><public>:listenable(creative_prop) = external {}

    # Called when the hold on a grabbed object is broken by forces being applied to it.  Provides the `creative_prop` that is no longer being grabbed.
    BreakHoldPropEvent<native><final><public>:listenable(creative_prop) = external {}
```

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `GrabRange` | `float` | つかめる距離（cm）。 |
| `StartingGrabDistance` | `?float` | つかんだ物を持つ距離（cm）。`false`なら、つかんだ時の距離のままです。 |
| `CurrentHoldDistance` | `?float` | 今持っている距離（cm）。何も持っていなければ`false`。`false`を入れると手放します。 |
| `HoldPointType` | `telekineticon_hold_point` | 物のどこを持つか（[telekineticon_hold_point](../telekineticon_hold_point/README.md)）。 |
| `HoldOrientationType` | `telekineticon_hold_orientation` | 持っている間の向き（[telekineticon_hold_orientation](../telekineticon_hold_orientation/README.md)）。 |
| `HoldStiffness` | `float` | つかむ強さ。 |
| `BreakDistance` | `float` | 持つ位置からこれ以上ずれると外れます（cm）。 |
| `GrabPropEvent` | `listenable(creative_prop)` | つかんだときに届きます。 |
| `DropPropEvent` | `listenable(creative_prop)` | 手放したときに届きます。 |
| `BreakHoldPropEvent` | `listenable(creative_prop)` | 力がかかって外れたときに届きます。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `Drop` | 持っている物を手放します。何も無ければ失敗します。 |
| `GetHeldProp` | 持っている物を返します。何も無ければ失敗します。 |
