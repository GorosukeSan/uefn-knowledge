# input_trigger_device.Unregister

> 要約: `Agent`を登録プレイヤーのリストから外す。登録プレイヤーが条件を満たすかは*Registered Player Behavior*で決まる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Removes `Agent` from the registered player list.
# *Registered Player Behavior* determines whether registered players meet the device requirements.
Unregister<public>(Agent:agent):void = external {}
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

# `Agent`を登録プレイヤーのリストから外す。
unregister_example := class(creative_device):
    @editable
    Target:input_trigger_device = input_trigger_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Unregister(Agent)
```
