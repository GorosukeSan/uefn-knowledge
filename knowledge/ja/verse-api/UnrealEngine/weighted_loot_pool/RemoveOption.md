# weighted_loot_pool.RemoveOption

> 要約: 候補を外す。入っていなければ失敗。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/LootPools`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Removes the first instance of `Option` from this pool's entries.
# Fails if `Option` is not one of this pool's entries.
RemoveOption<public>(Option:weighted_loot_entry)<transacts><decides>:void = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `a, b を足して a を RemoveOption → もう一度 a を RemoveOption → Rolls 3 で SelectLoot` → `remove=ok again=fail left=1 select=n=3 a=0 b=3`
