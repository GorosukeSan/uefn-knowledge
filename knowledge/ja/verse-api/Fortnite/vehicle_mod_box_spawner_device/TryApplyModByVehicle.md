# vehicle_mod_box_spawner_device.TryApplyModByVehicle

> 要約: 番号の MOD を車両に直接付ける。付けられなければ失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Apply the mod at `Index` in the device's list to `Vehicle`.
# * The first index in the list is `0` for Custom List Mod 1.
# * Triggers `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` as appropriate, regardless of `SetOverrideModApplyEvent`.
# * Fails if this device is disabled, *Possible Mods* is not set to `Custom List`, or `Index` or `Vehicle` is invalid.
# * `Vehicle` must be an actual `fort_vehicle`. A vehicle spawner device will not be valid.
# * `ModApplyOverriddenEvent`, `ModAppliedEvent`, `ModApplyFailEvent`, and `NoModEvent` are a few ways to get a `fort_vehicle` value.
TryApplyModByVehicle<public>(Index:int, Vehicle:fort_vehicle)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `車の Vehicle に TryApplyModByVehicle[0 / 1 / -1, V] → ModAppliedEvent の回数` → `no vehicle`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Vehicles }
using { /UnrealEngine.com/Temporary/Diagnostics }

tryapplymodbyvehicle_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Device.ModApplyFailedEvent.Subscribe(OnFailed)

    OnFailed(Result:tuple(?agent, fort_vehicle, int)):void =
        if (Device.TryApplyModByVehicle[0, Result(1)]):
            Print("車両に MOD を付け直した")
```
