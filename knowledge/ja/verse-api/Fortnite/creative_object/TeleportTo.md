# creative_object.TeleportTo

> 要約: `creative_object` を指定した位置・回転へテレポートする。トランスフォームを取るオーバーロードもある。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Teleports the `creative_object` to the specified `Position` and `Rotation`.
TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void = external {}

# Teleports the `creative_object` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
TeleportTo<public>(Transform:(/UnrealEngine.com/Temporary/SpatialMath:)transform)<transacts><decides>:void = external {}

@available {MinUploadedAtFNVersion := 4000}
# Teleports the `creative_device` to the specified location defined by `Transform`, also applies rotation and scale accordingly.
TeleportTo<public>(Transform:(/Verse.org/SpatialMath:)transform)<transacts><decides>:void = external {}
```

- オーバーロード: 3 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4000}`（v40.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 派生の creative_device（検証デバイス自身）で `TeleportTo[Y+50] → GetTransform → TeleportTo で戻す` → `ok=ok dy=50.000000 back=ok dyBack=0.000000`（creative_object そのものでは未確認）

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 指定したトランスフォームへテレポートする。失敗することがある。
teleportto_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        Destination := Prop.GetTransform()
        if (Prop.TeleportTo[Destination]):
            Print("テレポートした")
        else:
            Print("テレポートできなかった")
```
