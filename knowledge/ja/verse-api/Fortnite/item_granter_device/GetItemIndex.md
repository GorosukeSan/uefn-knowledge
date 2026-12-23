# item_granter_device.GetItemIndex

> 要約: このデバイスが作動時に付与する現在のアイテムのインデックスを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the current Item Index that this device will grant when activated.
GetItemIndex<public>()<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 挙動のまとめ
- 以下の実機の値は、アイテムを 1 つも登録していない granter（置いたまま）での結果。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetItemIndex` → `0`
- 片側だけ確認（v44.00 実機）: `GetItemIndex: Disable 中の CycleToNextItem・SetNextItem(-1)・RestockItems の後` → `index start=0 disabledCycleNext=-1 setNextMinus1=-1 afterRestock=-1`

## 例
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# このデバイスが作動時に付与する現在のアイテムのインデックスを返す。
getitemindex_example := class(creative_device):
    @editable
    Target:item_granter_device = item_granter_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetItemIndex()
        Print("GetItemIndex の値: {Value}")
```
