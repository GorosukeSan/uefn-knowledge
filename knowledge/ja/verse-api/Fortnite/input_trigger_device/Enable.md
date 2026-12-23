# input_trigger_device.Enable

> 要約: このデバイスを有効にする。デバイスの条件を満たすプレイヤーからの入力を受け付ける。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Enables this device.
# An Input Trigger will listen for inputs from players that meet the device requirements.
Enable<public>():void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `IsHeld(P) → Register(P) → IsHeld → Unregister → UnregisterAll → Disable → Enable（入力なし）` → `held0=0 afterRegister=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# このデバイスを有効にする。デバイスの条件を満たすプレイヤーからの入力を受け付ける。
enable_example := class(creative_device):
    @editable
    Target:input_trigger_device = input_trigger_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Enable()
```
