# Map.AddMapLayer

> 要約: Adds a `map_layer` to the simulation entity. Registered layers are dropped when the round ends, add them again for the next round. Returns an error if the layer is already registered or the entity is not in a world.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Adds a `map_layer` to the simulation entity. Registered layers are dropped when the round ends, add them again for the next round. Returns an error if the layer is already registered or the entity is not in a world.
(Entity:entity).AddMapLayer<native><public>(Layer:map_layer(has_map_member_info)):result(void, add_map_layer_error)
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.AddMapLayer(...)` と呼ぶ

## 実機での挙動
（未検証）
