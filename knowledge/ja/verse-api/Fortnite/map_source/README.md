# map_source

> 要約: Base for the places a map image can come from, and the area it covers.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Base for the places a map image can come from, and the area it covers.
map_source<native><public> := class<abstract><epic_internal>:
    @available {MinUploadedAtFNVersion := 4400}
    # Center of the area in world space. A view with a `NaN`, `Inf` or `-Inf` component in its center is ignored when set on a layer.
    Center<native><public>:(/Verse.org/SpatialMath:)vector3

    @available {MinUploadedAtFNVersion := 4400}
    # Length and width (in centimeters) of the square area the map covers. Must be greater than `0.0`. A view with a `NaN`, `Inf`, `-Inf`, zero or negative width is ignored when set on a layer.
    Width<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Center` | `Center<native><public>:(/Verse.org/SpatialMath:)vector3` | Center of the area in world space. A view with a `NaN`, `Inf` or `-Inf` component in its center is ignored when set on a layer. |
| `Width` | `Width<native><public>:float = external {}` | Length and width (in centimeters) of the square area the map covers. Must be greater than `0.0`. A view with a `NaN`, `Inf`, `-Inf`, zero or negative width is i |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: Width に NaN・0・-1・Inf、Center に NaN を入れた View は、set しても無視されて前の値が残る（読み返し）。
