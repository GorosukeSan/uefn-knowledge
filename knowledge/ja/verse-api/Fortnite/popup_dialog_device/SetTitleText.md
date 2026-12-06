# popup_dialog_device.SetTitleText

> 要約: ポップアップの*Title*テキストを設定する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Title* text for this popup. `Text` should be no more than `32` characters.
SetTitleText<public>(Text:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `Text`は32文字以内にする。
