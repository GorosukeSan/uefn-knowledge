# telekineticon_component

> 要約: オブジェクトをつかんで操作するテレキネシスコンポーネント。つかむ（`GrabPropEvent`）、落とす（`DropPropEvent`）、保持が壊れる（`BreakHoldPropEvent`）のイベントを持つ。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Items`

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
| `GrabRange` `@editable` | `var GrabRange<public>:float = external {}` | 物体をつかめる距離（cm）。`0.0`、`NaN`、負の値を指定すると射程はない。`Inf` を指定すると、playspace 内のどの物体にも効果が及ぶ。 |
| `StartingGrabDistance` `@editable` | `var StartingGrabDistance<public>:?float = external {}` | つかんだ agent の前方ベクトルに沿って、物理 prop を保持する agent の前方の距離（cm）。false なら、agent の位置を基準に、物体はつかんだ場所にとどまる。`0.0`、`NaN`、負の値を指定すると、距離 `0.0` cm で保持する。`Inf` を指定すると、可能な限り遠い距離で保持する。 |
| `CurrentHoldDistance` `@editable` | `var CurrentHoldDistance<public>:?float = external {}` | つかんだ agent から、その前方ベクトルに沿った物理 prop までの現在の距離（cm）。false なら、現在物理 prop を保持していない。prop を保持中に false を設定すると、prop は放される。`0.0`、`NaN`、負の値を指定すると、距離 `0.0` cm で保持する。`Inf` を指定すると、可能な限り遠い距離で保持する。 |
| `HoldPointType` `@editable` | `var HoldPointType<public>:telekineticon_hold_point = external {}` | 物体のどこをつかむかを決める。 |
| `HoldOrientationType` `@editable` | `var HoldOrientationType<public>:telekineticon_hold_orientation = external {}` | つかんだときの物体の回転を決める。 |
| `HoldStiffness` `@editable` | `var HoldStiffness<public>:float = external {}` | 物理 prop を保持する加速度の強さ（cm/秒^2）。1kg の prop の場合、`1.0` 程度だとプレイヤーが動いたときに物体を地面の上で引きずれる。`10.0` 程度だと上を向いたときに地面から持ち上がるが、ある距離までに限られる。`100.0` 程度だと多少ぐらつきながら保持する。`1000.0` 程度だとぐらつきがごく小さく、固く保持する。`0.0`、`NaN`、負の値を指定すると `0.0` に切り上げられる。`Inf` を指定すると保持は剛体的になり、力は保持中の物体に影響しない。 |
| `BreakDistance` `@editable` | `var BreakDistance<public>:float = external {}` | 加えられた力で物体が保持位置からこの距離（cm）を超えて押されると、保持が外れる。値が大きいほど、物体は押し動かされてもばねのように保持位置へ戻る。`0.0`、`NaN`、負の値を指定すると、物理的な干渉が少しでもあれば物体を落とす。`Inf` を指定すると、保持は外れない。 |
| `GrabPropEvent` | `GrabPropEvent<native><final><public>:listenable(creative_prop) = external {}` | 物体がつかまれたときに呼ばれる。保持された `creative_prop` を渡す。 |
| `DropPropEvent` | `DropPropEvent<native><final><public>:listenable(creative_prop) = external {}` | つかんだ物体を放したときに呼ばれる。放された `creative_prop` を渡す。 |
| `BreakHoldPropEvent` | `BreakHoldPropEvent<native><final><public>:listenable(creative_prop) = external {}` | つかんでいる物体の保持が、加えられた力で外れたときに呼ばれる。つかめなくなった `creative_prop` を渡す。 |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Drop](Drop.md) | 掴んでいるオブジェクトがあれば手放す。何も掴んでいなければ失敗する（`<decides>`）。 |
| [GetHeldProp](GetHeldProp.md) | 現在掴んでいるオブジェクト（`creative_prop`）を返す。何も掴んでいなければ失敗する（`<decides>`）。 |
