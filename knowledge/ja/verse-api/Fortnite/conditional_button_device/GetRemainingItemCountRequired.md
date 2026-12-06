# conditional_button_device.GetRemainingItemCountRequired

> 要約: キーアイテムがあと何個いるかを返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns the remaining quantity of a specific key item type that needs to be collected in order to activate the switch.
GetRemainingItemCountRequired<public>(KeyItemIndex:int)<transacts>:int = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetRemainingItemCountRequired(0 / 1)` → `0=1 1=1`
