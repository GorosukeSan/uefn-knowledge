# map_shape

> 要約: Shape of the minimap panel.
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
@import_as("/*.Emap_shape")
# Shape of the minimap panel.
map_shape<native><public> := enum<open>:
    # Leaves the shape to the player setting.
    Default
    # Square panel.
    Square
    # Circular panel.
    Circular
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- v44.00: Square と Circular で、ミニマップの画面は同じ四角だった（目視のみ）。
