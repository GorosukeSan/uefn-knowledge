# map_material_source

> 要約: Map image taken from a material.
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Map image taken from a material.
map_material_source<native><public> := class<final>(map_source):
    @available {MinUploadedAtFNVersion := 4400}
    # Material to show as the map.
    Material<native><public>:material
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Material` | `Material<native><public>:material` | Material to show as the map. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: UI 用のマテリアルの色がそのまま出て、半透明の分は後ろが透けた。パラメータのあるマテリアルは `M_Map{}` と作って渡す（目視のみ）。
