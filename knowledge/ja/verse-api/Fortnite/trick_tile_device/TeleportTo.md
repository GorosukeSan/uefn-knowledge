# trick_tile_device.TeleportTo

> 要約: `trick_tile_device` を、指定した `Position` と `Rotation` へテレポートする。テレポートするのはトリガーだけで、対象の建築物は変わらない。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Teleports the `trick_tile_device` to the specified `Position` and `Rotation`.
# Only the trigger will teleport, the target buildings will not change.
TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

# Teleports the `trick_tile_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
# Only the trigger will teleport, the target buildings will not change.
TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

teleportto_example := class(creative_device):
    @editable
    Device:trick_tile_device = trick_tile_device{}

    OnBegin<override>()<suspends>:void =
        Current := Device.GetTransform()
        Target := vector3{X := Current.Translation.X + 300.0, Y := Current.Translation.Y, Z := Current.Translation.Z}
        if (Device.TeleportTo[Target, Current.Rotation]):
            Print("トリガーを移動した")
```
