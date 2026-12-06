# text_base.GetText

> 要約: 表示している文字を string で返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Gets the text currently in the widget.
GetText<native><public>():string
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定 / DefaultText := hello の GetText、画面上の GetText` → `default=[] defaultText=[hello] onScreen=[hello]`
