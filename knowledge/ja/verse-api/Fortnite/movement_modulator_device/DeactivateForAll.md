# movement_modulator_device.DeactivateForAll

> 要約: すべての`agent`から移動効果を取り除く。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes the movement effect from all Agents.
DeactivateForAll<public>()<transacts>:void = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: `Activate(P) → ApplyMovementSpeed(P, 3 つの値) → ClearMovementSpeed → Deactivate(P) → DeactivateForAll → Disable → Enable` → `no error`
- 片側だけ確認（v44.00 実機）: `Activate → Disable → Activate → Enable → Activate → DeactivateForAll。ActivationEvent の累計` → `| activate: act=1 | off: act=1 | activateOff: act=1 | on: act=1 | activateOn: act=2 | deactivateAll: act=2 | activateAgain: act=3 | deactivate: act=3 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

deactivateforall_example := class(creative_device):
    @editable
    Device:movement_modulator_device = movement_modulator_device{}

    OnBegin<override>()<suspends>:void =
        Device.DeactivateForAll()
```
