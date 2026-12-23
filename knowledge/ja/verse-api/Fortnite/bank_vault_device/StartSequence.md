# bank_vault_device.StartSequence

> 要約: 金庫を開ける手順を始める（止めていれば再開する）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Begin the sequence of events to open the vault door without thermite, or unpauses the sequence if it was paused. Requires the device to be enabled. Weakpoints can only be damaged while the vault sequence is active.
StartSequence<override>():void = external {}
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `StartSequenceEvent / ActivateWeakpointEvent を購読して StartSequence → 1 秒後` → `startEvents=1 activateWeakEvents=1 lastIndex=0 sequence=true index=0 health=750.000000`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 金庫を開ける手順を始める（止めていれば再開する）。
startsequence_example := class(creative_device):
    @editable
    Target:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.StartSequence()
```
