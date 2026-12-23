# conditional_button_device.GetItemCountRequired

> 要約: キーアイテムの必要数を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the total quantity of a specific key item type that needs to be collected in order to activate the switch.
GetItemCountRequired<public>(KeyItemIndex:int)<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetItemCountRequired(0 / 1 / -1)` → `0=1 1=1 -1=0`
<!-- CHK:BEGIN -->

## 注意点
- 範囲外の番号 -1 は 0 を返した。

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# キーアイテムの必要数を返す。
getitemcountrequired_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetItemCountRequired(0)
        Print("GetItemCountRequired の値: {Value}")
```
