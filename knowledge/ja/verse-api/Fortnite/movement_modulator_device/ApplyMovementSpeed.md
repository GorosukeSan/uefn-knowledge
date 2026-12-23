# movement_modulator_device.ApplyMovementSpeed

> 要約: Applies the provided `SpeedEffect` to the `Agent`.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Applies the provided `SpeedEffect` to the `Agent`.
ApplyMovementSpeed<public>(Agent:agent, MovementSpeed:movement_modulator_speed):void = external {}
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

applymovementspeed_example := class(creative_device):
    @editable
    Device:movement_modulator_device = movement_modulator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人を 5 秒間 1.5 倍速にする。
        Speed := movement_modulator_speed{SpeedMultiplier := 1.5, Duration := 5.0}
        Device.ApplyMovementSpeed(Agent, Speed)
```
