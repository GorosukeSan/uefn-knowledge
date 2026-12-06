# conditional_button_device.SetItemCountRequired

> 要約: キーアイテムの必要数を設定する（番号は 0 から）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the quantity of a specific key item type that needs to be collected in order to activate the switch.
# `KeyItemIndex` ranges from `0` to number of key item types - 1.
SetItemCountRequired<public>(KeyItemIndex:int, Count:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `SetItemCountRequired(0, 3) → Get / GetRemaining、範囲外の 5 番にも` → `index0 1->3 remaining=3 | index5 set2 -> 0`

## 注意点
- 範囲外の 5 番に設定しても、5 番の必要数は 0 のままだった。
