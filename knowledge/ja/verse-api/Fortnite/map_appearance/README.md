# map_appearance

> 要約: Complete appearance of the map. The winning layer supplies all of it.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Complete appearance of the map. The winning layer supplies all of it.
map_appearance<native><public> := struct<concrete><computes>:
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Zoom` | `Zoom<native><public>:map_zoom = external {}` | How zoomed in the minimap is. |
| `Shape` | `Shape<native><public>:map_shape = external {}` | Shape of the minimap panel. |
| `RotationMode` | `RotationMode<native><public>:map_rotation_mode = external {}` | Whether the minimap rotates with the player. |
| `Opacity` | `Opacity<native><public>:float = external {}` | Opacity of the map. The valid range is between `0.0` and `1.0`, other values are clamped. An appearance with a `NaN`, `Inf` or `-Inf` opacity is ignored when se |
| `ShowInfoPanel` | `ShowInfoPanel<native><public>:logic = external {}` | Whether the game info panel on the full screen map is shown. |
| `WalkingOpacity` | `WalkingOpacity<native><public>:?float = external {}` | Opacity of the map while the character is moving. The valid range is between `0.0` and `1.0`, other values are clamped. An appearance with a `NaN`, `Inf` or `-I |
| `MaskedMaterial` | `MaskedMaterial<native><public>:?material = external {}` | Material masking the map image. Unset applies no mask. The live capture ignores it. |

## 実機での挙動
（未検証）
