# entity.RemoveAllTags

> 要約: 指定した型（と派生）の tag を全部外す。1 つも無ければ失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
RemoveAllTags<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a×2, b×1 から RemoveAllTags[probe_tag_a] を 2 回` → `first=ok again=fail b=true`
