# text_justification

> 要約: テキストの揃え（左など）を表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
# Text justification values:
# Left: Justify the text logically to the left based on current culture.
# Center: Justify the text in the center.
# Right: Justify the text logically to the right based on current culture.
# The Left and Right value will flip when the local culture is right-to-left.
text_justification<native><public> := enum:
    Left
    Center
    Right
    InvariantLeft
    InvariantRight
```

## 仕様（宣言）
- 既定値は `Left`（実機: 何も指定しない text の `GetJustification` が `Left`）。
- `DefaultJustification := Right` で作ると `GetJustification` は `Right`（実機）。
- `SetJustification(InvariantRight)` の後に `GetJustification` を読むと `Right` が返る（実機）。Invariant 系の値は読み出しで `Left` / `Right` に畳まれる。読み戻した値で `InvariantRight` を判別することはできない。
