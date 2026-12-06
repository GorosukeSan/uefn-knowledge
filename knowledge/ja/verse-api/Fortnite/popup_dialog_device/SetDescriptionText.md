# popup_dialog_device.SetDescriptionText

> 要約: ポップアップの*Description*テキストを設定する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the *Description* text for this popup. `Text` should be no more than `350` characters.
SetDescriptionText<public>(Text:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- `Text`は350文字以内にする。
