# movement_modulator_device.ClearMovementSpeed

> 要約: Clears movement speed effects from the provided `Agent` applied by this device. This does not affect velocity or impulses.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Clears movement speed effects from the provided `Agent` applied by this device.
# This does not affect velocity or impulses.
ClearMovementSpeed<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Activate(P) → ApplyMovementSpeed(P, 3 つの値) → ClearMovementSpeed → Deactivate(P) → DeactivateForAll → Disable → Enable` → `no error`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

clearmovementspeed_example := class(creative_device):
    @editable
    Device:movement_modulator_device = movement_modulator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Device.ClearMovementSpeed(Agent)
```
