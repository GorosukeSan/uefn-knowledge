# map_texture_source

> 要約: Map image taken from a texture.
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image taken from a texture.
map_texture_source<native><public> := class<final>(map_source):
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Image` | `Image<native><public>:texture` | Texture to show as the map. |

## 実機での挙動
（未検証）
