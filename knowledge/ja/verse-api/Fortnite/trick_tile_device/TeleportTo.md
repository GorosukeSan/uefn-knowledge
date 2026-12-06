# trick_tile_device.TeleportTo

> 要約: `trick_tile_device` を、指定した `Position` と `Rotation` へテレポートする。テレポートするのはトリガーだけで、対象の建築物は変わらない。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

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
