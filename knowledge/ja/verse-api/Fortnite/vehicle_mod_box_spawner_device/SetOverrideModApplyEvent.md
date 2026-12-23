# vehicle_mod_box_spawner_device.SetOverrideModApplyEvent

> 要約: true にすると MOD を付ける代わりに ModApplyOverriddenEvent だけが出る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# If `Override` is `true`, destroying the mod box with a vehicle will trigger `ModApplyOverriddenEvent` and a mod will not be applied.
# * In this case, destroying the mod box will not trigger `ModAppliedEvent`, `ModApplyFailEvent`, or `NoModEvent`.
# * The values returned by `ModApplyOverriddenEvent` can be used for `TryApplyModByAgent` and `TryApplyModByVehicle`, so the event can be handled manually.
# * See `ModApplyOverriddenEvent` for more information.
SetOverrideModApplyEvent<public>(Override:logic):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetOverrideModApplyEvent(true) → TryApplyModByVehicle[1, V] → ModApplyOverriddenEvent の回数、false に戻す` → `no vehicle`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Vehicles }
using { /UnrealEngine.com/Temporary/Diagnostics }

setoverridemodapplyevent_example := class(creative_device):
    @editable
    Device:vehicle_mod_box_spawner_device = vehicle_mod_box_spawner_device{}

    OnBegin<override>()<suspends>:void =
        # true にすると MOD は付かず ModApplyOverriddenEvent だけが出る。
        Device.SetOverrideModApplyEvent(true)
        Device.ModApplyOverriddenEvent.Subscribe(OnOverridden)

    OnOverridden(Result:tuple(?agent, fort_vehicle, int)):void =
        Print("MOD の適用が上書きされた 番号 {Result(2)}")
```
