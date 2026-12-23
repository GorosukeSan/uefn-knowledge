# bank_vault_interface.RestoreActiveWeakpoint

> 要約: アクティブなウィークポイントを全回復する。デバイスが有効で、アクティブなウィークポイントが必要。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Restores the active weakpoint to full health. Requires the device to be enabled. Must have active weakpoint.
RestoreActiveWeakpoint<public>():void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 確認済み（v44.00 実機、半分にした体力が最大に戻った（GetActiveWeakpointHealth と最大の読みの一致））: `金庫を bank_vault_interface で受け、Reset → Enable → StartSequence → 弱点が出た後に PauseSequence → StartSequence → SetActiveWeakpointHealth(半分) → RestoreActiveWeakpoint → DestroyActiveWeakpoint → ForceOpen → Reset。状態とイベントの並び` → `count=5 dps=25.000000 | reset seq=0 idx=- hp=-/750.000000 | start2s seq=1 idx=0 hp=750.000000/750.000000 | pause seq=0 idx=0 hp=750.000000/750.000000 | half seq=1 idx=0 hp=375.000000/750.000000 | restore seq=1 idx=0 hp=750.000000/750.000000 | destroy seq=1 idx=1 hp=750.000000/750.000000 | +3s seq=1 idx=1 hp=750.000000/750.000000 | force seq=0 idx=1 hp=0.000000/750.000000 | reset seq=0 idx=- hp=-/750.000000 | ev=start,act0,des0,act1,open`

## 注意点
- デバイスの有効化とアクティブなウィークポイントが前提

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# アクティブなウィークポイントを全回復する。デバイスが有効で、アクティブなウィークポイントが必要。
restoreactiveweakpoint_example := class(creative_device):
    @editable
    Vault:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Use(Vault)

    Use(Target:bank_vault_interface):void =
        Target.RestoreActiveWeakpoint()
```
