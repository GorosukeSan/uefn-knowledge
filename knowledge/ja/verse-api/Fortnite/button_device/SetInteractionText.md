# button_device.SetInteractionText

> 要約: プレイヤーがボタンに近づいて見たときに表示されるテキストを設定する。`Text` は64文字まで。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Sets the text that displays when an `agent` is close to this button and looks at it. `Text` is limited to `64` characters.
SetInteractionText<public>(Text:message):void = external {}
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 注意点
- テキストは64文字まで
