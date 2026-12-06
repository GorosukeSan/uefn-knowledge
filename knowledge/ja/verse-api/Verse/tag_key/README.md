# tag_key

> 要約: AddTag が返す、足した 1 個を指す値（= で比べられる）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Simulation/Tags`

## 宣言
```verse
@import_as("/*.FVerseTagKey")
# A `tag_key` is the return value from adding a `tag` to a container implementing the `has_tags` interface, and is used to selectively remove such an instance from the same container.
tag_key<native><public> := struct<uht_comparable><internal>:
```

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `別々の entity・同じ entity の tag_key を = で比べる` → `acrossEntities=ne sameEntity=ne self=eq`
