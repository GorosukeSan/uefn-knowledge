# entity.ContainsTag

> 要約: 指定した型（と派生）の tag が 1 つでも付いていれば成功。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
ContainsTag<override><native><final>(tag_type:castable_subtype(tag))<decides><reads>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a を付けた entity で ContainsTag（a / 基底 tag / b）` → `a=ok base=ok b=fail`
