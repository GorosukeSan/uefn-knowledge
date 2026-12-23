# telekineticon_component

> 要約: オブジェクトをつかんで操作するテレキネシスコンポーネント。つかむ（`GrabPropEvent`）、落とす（`DropPropEvent`）、保持が壊れる（`BreakHoldPropEvent`）のイベントを持つ。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Items`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `GrabRange` `@editable` | `var GrabRange<public>:float = external {}` | The distance, in cm, objects can be grabbed. If `0.0`, `NaN`, or a negative value is provided, there is no range. If `Inf` is provided, any object in the playsp |
| `StartingGrabDistance` `@editable` | `var StartingGrabDistance<public>:?float = external {}` | The distance in front of the grabbing agent, in cm, the physical prop is held, along the agent`s forward vector. If false, the object stays where it was grabbed |
| `CurrentHoldDistance` `@editable` | `var CurrentHoldDistance<public>:?float = external {}` | The current distance, in cm, from the grabbing agent to the physical prop, along the agent`s forward vector. If false, no physical prop is currently being held. |
| `HoldPointType` `@editable` | `var HoldPointType<public>:telekineticon_hold_point = external {}` | Determines where on the object the object is grabbed. |
| `HoldOrientationType` `@editable` | `var HoldOrientationType<public>:telekineticon_hold_orientation = external {}` | Determines the object`s rotation when grabbed. |
| `HoldStiffness` `@editable` | `var HoldStiffness<public>:float = external {}` | The strength of the acceleration, in cm/second^2, that holds the physical prop. With a 1kg prop - ~`1.0` would allow the object to be dragged on the ground when |
| `BreakDistance` `@editable` | `var BreakDistance<public>:float = external {}` | The hold breaks when an applied force pushes the object past this distance, in cm, from its hold position.  Larger values will allow the object to be pushed aro |
| `GrabPropEvent` | `GrabPropEvent<native><final><public>:listenable(creative_prop) = external {}` | Called when an object is grabbed. Provides the held `creative_prop`. |
| `DropPropEvent` | `DropPropEvent<native><final><public>:listenable(creative_prop) = external {}` | Called when a grabbed object is dropped. Provides the dropped `creative_prop`. |
| `BreakHoldPropEvent` | `BreakHoldPropEvent<native><final><public>:listenable(creative_prop) = external {}` | Called when the hold on a grabbed object is broken by forces being applied to it.  Provides the `creative_prop` that is no longer being grabbed. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Drop](Drop.md) | If the item has a grabbed object, drop it. Fails if no object is being grabbed. |
| [GetHeldProp](GetHeldProp.md) | Get the current object being grabbed. Fails if no object is being grabbed. |
