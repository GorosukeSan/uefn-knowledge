# bank_vault_device.DestroyActiveWeakpoint

> 要約: 今の弱点を壊す（DestroyWeakpointEvent）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Destroy the active weakpoint. Requires the device to be enabled. Must have active weakpoint.
DestroyActiveWeakpoint<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start → DestroyWeakpointEvent を購読して DestroyActiveWeakpoint → 1 秒後の番号` → `index 0->1 destroyEvents=1 destroyedIndex=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 今の弱点を壊す（DestroyWeakpointEvent）。
destroyactiveweakpoint_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.DestroyActiveWeakpoint()
```
