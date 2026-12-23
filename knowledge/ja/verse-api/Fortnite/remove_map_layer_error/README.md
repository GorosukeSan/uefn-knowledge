# remove_map_layer_error

> 要約: Error returned when a layer cannot be removed.
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Error returned when a layer cannot be removed.
remove_map_layer_error<public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- v44.00: 返るのは、登録していない層・もう外した層のとき。
