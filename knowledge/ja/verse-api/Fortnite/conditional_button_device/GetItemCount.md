# conditional_button_device.GetItemCount

> 要約: agent がそのキーアイテムを何個持っているかを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns how many items an `Agent` has of the item stored at `KeyItemIndex`.
GetItemCount<public>(Agent:agent, KeyItemIndex:int):int = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetItemCount(P, 0 / 1)（何も持たせていない）` → `0=0 1=0`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent がそのキーアイテムを何個持っているかを返す。
getitemcount_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Value := Target.GetItemCount(Agent, 0)
        Print("GetItemCount の値: {Value}")
```
