# entity.RemoveTag

> 要約: AddTag の tag_key で、その 1 個を外す。外せたら成功、無ければ失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
RemoveTag<override><native><final>(Key:tag_key)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `K1 を 2 回 RemoveTag（K2 は残す）` → `first=ok again=fail stillContains=true`
- 片側だけ確認（v44.00 実機）: `別の entity の tag_key を渡す（Y.RemoveTag[X の key]）境界入力と、その後の持ち主での RemoveTag` → `Y.RemoveTag(KX)=fail yHas=t xHas=t X.RemoveTag(KX)=ok Y.RemoveTag(KY)=ok` — 2方向目: K1 を 2 回 RemoveTag で first=ok again=fail
