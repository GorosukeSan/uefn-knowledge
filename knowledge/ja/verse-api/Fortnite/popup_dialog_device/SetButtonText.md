# popup_dialog_device.SetButtonText

> 要約: ポップアップの指定した`Index`のボタンの*Button Text*を設定する。`Text`が空なら*OK*と表示される。ボタン1は`Index`が0。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Button Text* for a button at a specific index on this popup.
# * `Text` should be no more than `24` characters.
# * If `Text` is empty the button will show *OK* instead.
# * Button 1 uses `Index` 0.
SetButtonText<public>(Text:message, Index:int):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `Text`は24文字以内にする。
