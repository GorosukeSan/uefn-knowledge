# Map.GetMapLayers

> 要約: Returns the registered map layers on the simulation entity. They are the live layers, only the concrete `member_info` is erased.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns the registered map layers on the simulation entity. They are the live layers, only the concrete `member_info` is erased.
(Entity:entity).GetMapLayers<native><public>()<reads>:[]map_layer(has_map_member_info)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）
- 拡張関数: `entity` の値に対して `X.GetMapLayers(...)` と呼ぶ

## 実機での挙動
（未検証）
