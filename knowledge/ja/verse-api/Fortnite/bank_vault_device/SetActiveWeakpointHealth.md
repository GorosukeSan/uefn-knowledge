# bank_vault_device.SetActiveWeakpointHealth

> 要約: 今の弱点の体力を設定する（0 で壊れる。最大体力で頭打ち）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Set active weakpoint's health. Setting it to `0.0` will destroy the weakpoint. Clamps to maximum of WeakpointMaxHealth.
SetActiveWeakpointHealth<override>(NewHealth:float):void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start → Pause → SetActiveWeakpointHealth(50) / (最大 + 100)` → `set50=50.000000 setOverMax=750.000000 max=750.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 今の弱点の体力を設定する（0 で壊れる。最大体力で頭打ち）。
setactiveweakpointhealth_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetActiveWeakpointHealth(50.0)
```
