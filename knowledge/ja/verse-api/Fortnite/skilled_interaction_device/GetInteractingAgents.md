# skilled_interaction_device.GetInteractingAgents

> 要約: 現在インタラクション中の `agent` の配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Gets the `agent`(s) who are currently interacting
GetInteractingAgents<public>():[]agent = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getinteractingagents_example := class(creative_device):
    @editable
    Device:skilled_interaction_device = skilled_interaction_device{}

    OnBegin<override>()<suspends>:void =
        Active := Device.GetInteractingAgents()
        Print("インタラクション中: {Active.Length} 人")
```
