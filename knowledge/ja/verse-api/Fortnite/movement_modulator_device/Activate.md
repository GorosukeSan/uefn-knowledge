# movement_modulator_device.Activate

> 要約: このデバイスの移動効果を`Agent`に適用する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Activates this device's movement effect on `Agent`.
Activate<public>(Agent:agent):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->
- 片側だけ確認（v44.00 実機）: 無効の間の Activate では ActivationEvent は出ない。有効に戻すと呼ぶたびに 1 回出る。
- 片側だけ確認（v44.00 実機）: `Activate → Disable → Activate → Enable → Activate → DeactivateForAll。ActivationEvent の累計` → `| activate: act=1 | off: act=1 | activateOff: act=1 | on: act=1 | activateOn: act=2 | deactivateAll: act=2 | activateAgain: act=3 | deactivate: act=3 `

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

activate_example := class(creative_device):
    @editable
    Device:movement_modulator_device = movement_modulator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人に移動効果を与える。
        Device.Activate(Agent)
```
