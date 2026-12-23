# text_overflow_policy

> 要約: テキストがはみ出したときの扱い（クリップ、省略記号など）を表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Text overflow policy values:
# Clip: Overflowing text will be clipped.
# Ellipsis: Overflowing text will be replaced with an ellipsis.
text_overflow_policy<native><public> := enum:
    Clip
    Ellipsis
```

## 仕様（宣言）
- 既定値は `Clip`（実機: 何も指定しない text の `GetOverflowPolicy` が `Clip`）。
- `DefaultOverflowPolicy := Ellipsis` で作ると `GetOverflowPolicy` は `Ellipsis`（実機）。`SetOverflowPolicy` で `Ellipsis` → `Clip` に変えて読み返せる（実機）。
