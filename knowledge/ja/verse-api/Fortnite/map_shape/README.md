# map_shape

> 要約: Shape of the minimap panel.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@import_as("/*.Emap_shape")
# Shape of the minimap panel.
map_shape<native><public> := enum<open>:
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 値
```verse
Default  # Leaves the shape to the player setting.
Square  # Square panel.
Circular  # Circular panel.
```

## 実機での挙動
（未検証）
