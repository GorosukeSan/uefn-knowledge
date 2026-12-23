# fort_vehicle.TeleportTo

> 要約: `fort_vehicle`を指定した`Position`と`Rotation`へテレポートする。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Vehicles`

## 宣言
```verse
# Teleports the `fort_vehicle` to the specified `Position` and `Rotation`.
TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void

@available {MinUploadedAtFNVersion := 4400}
# Teleports the `fort_vehicle` to the specified `Position` and `Rotation`.
TeleportTo<public>(Position:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation)<transacts><decides>:void
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 確認済み（v44.00 実機、TeleportTo の成否と位置の変化・IsInAir）: `止まっているとき → 10m 上へ TeleportTo して 0.2 秒後 → 3 秒後 の IsOnGround / IsInAir / IsInWater` → `rest ground=1 air=0 water=0 | teleport=1 dz=982.626826 ground=0 air=1 water=0 | after3s ground=1 air=0 water=0`

## 例
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Vehicles }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# `fort_vehicle`を指定した`Position`と`Rotation`へテレポートする。失敗することがある（`<decides>`）。
teleportto_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
            Vehicle := Character.GetVehicle[]
        then:
            if (Vehicle.TeleportTo[vector3{Forward := 0.0, Left := 0.0, Up := 100.0}, MakeRotationFromYawPitchRollDegrees(0.0, 0.0, 0.0)]):
                Print("TeleportTo が成功した")
            else:
                Print("TeleportTo が失敗した")
```
