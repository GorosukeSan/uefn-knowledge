# conditional_button_device.IsHoldingItem

> 要約: agent がキーアイテムのどれか（番号を渡すとその番号）を持っていれば成功する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns if the `Agent` is currently holding any of the items stored in the Device.
IsHoldingItem<public>(Agent:agent)<transacts><decides>:void = external {}

# Returns if the `Agent` is currently holding the item stored at `KeyItemIndex`.
IsHoldingItem<public>(Agent:agent, KeyItemIndex:int)<transacts><decides>:void = external {}
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `IsHoldingItem[P] / IsHoldingItem[P, 0]（何も持たせていない）` → `any=false index0=false`
<!-- CHK:BEGIN -->

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent がキーアイテムのどれか（番号を渡すとその番号）を持っていれば成功する。
isholdingitem_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Target.IsHoldingItem[Agent]):
            Print("IsHoldingItem が成功した")
        else:
            Print("IsHoldingItem が失敗した")
```
