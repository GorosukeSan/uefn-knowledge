# diagnostic

> 要約: ログにだけ出る不透明な診断メッセージ（diagnostic 同士・string と + でつなげる）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@predicts_compatible
# An opaque diagnostic message that only shows up in diagnostic logs. The format of the diagnostic may change at any time without warning and may not be inspected by Verse code.
diagnostic<native><public> := class<computes><epic_internal>:
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `ToDiagnostic(1) + ToDiagnostic("two") + " three" を Print` → `printed`
