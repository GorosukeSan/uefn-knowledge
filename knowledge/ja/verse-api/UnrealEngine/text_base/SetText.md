# text_base.SetText

> 要約: 表示する文字を設定する（GetText は string で返る）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Sets the text displayed in the widget.
SetText<native><public>(InText:message):void
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `画面に足していない text_block で GetText → SetText → GetText` → `notAdded: before=a after=b`
