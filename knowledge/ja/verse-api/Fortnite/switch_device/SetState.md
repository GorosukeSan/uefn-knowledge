# switch_device.SetState

> 要約: オン・オフを直接設定する（agent を渡すとその agent の状態）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the state of the switch to a specific value for a specific `Agent`.
# Use when the device has *Store State Per Player* set to *Yes*.
SetState<public>(Agent:agent, State:logic):void = external {}

# Sets the state of the switch to a specific value.
# Use when the device has *Store State Per Player* set to *No*.
SetState<public>(State:logic):void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetState(true / false) → GetCurrentState[]、SetState(P, true)` → `setTrue=on setFalse=off agentTrue(agent/global)=on/on`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setstate_example := class(creative_device):
    @editable
    Device:switch_device = switch_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetState(true)
```
