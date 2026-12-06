# advanced_storm_beacon_device.TeleportTo

> 要約: `advanced_storm_beacon_device` を指定した位置・回転へテレポートする。既存の嵐は新しい位置を狙わないが、新しく生成される嵐は狙う。失敗することがある（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Teleports the `advanced_storm_beacon_device` to the specified `Position` and `Rotation`.
# Existing storms will not target the new location, but newly generated storms will.
TeleportTo<override>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

# Teleports the `advanced_storm_beacon_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
# Existing storms will not target the new location, but newly generated storms will.
TeleportTo<override>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き

## 注意点
- 既存の嵐は新しい位置を対象にしない
