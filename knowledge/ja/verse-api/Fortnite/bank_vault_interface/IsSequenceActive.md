# bank_vault_interface.IsSequenceActive

> 要約: 金庫のシーケンスが進行中で、一時停止していなければ成功する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Whether the vault sequence is currently active and not paused.
IsSequenceActive<public>()<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `金庫を bank_vault_interface で受け、Reset → Enable → StartSequence → 弱点が出た後に PauseSequence → StartSequence → SetActiveWeakpointHealth(半分) → RestoreActiveWeakpoint → DestroyActiveWeakpoint → ForceOpen → Reset。状態とイベントの並び` → `count=5 dps=25.000000 | reset seq=0 idx=- hp=-/750.000000 | start2s seq=1 idx=0 hp=750.000000/750.000000 | pause seq=0 idx=0 hp=750.000000/750.000000 | half seq=1 idx=0 hp=375.000000/750.000000 | restore seq=1 idx=0 hp=750.000000/750.000000 | destroy seq=1 idx=1 hp=750.000000/750.000000 | +3s seq=1 idx=1 hp=750.000000/750.000000 | force seq=0 idx=1 hp=0.000000/750.000000 | reset seq=0 idx=- hp=-/750.000000 | ev=start,act0,des0,act1,open`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 金庫のシーケンスが進行中で、一時停止していなければ成功する（`<decides>`）。
issequenceactive_example := class(creative_device):
    @editable
    Vault:bank_vault_device = bank_vault_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Use(Vault)

    Use(Target:bank_vault_interface):void =
        if (Target.IsSequenceActive[]):
            Print("IsSequenceActive が成功した")
        else:
            Print("IsSequenceActive が失敗した")
```
