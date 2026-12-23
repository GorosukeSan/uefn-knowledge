# map_texture_source

> 要約: Map image taken from a texture.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image taken from a texture.
map_texture_source<native><public> := class<final>(map_source):
    @available {MinUploadedAtFNVersion := 4400}
    # Texture to show as the map.
    Image<native><public>:texture
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Image` | `Image<native><public>:texture` | Texture to show as the map. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 取り込んだテクスチャが、そのまま色も向きも変わらずに出た。画像の上が +X 側（目視のみ）。
