# Map（モジュール直下の関数・値）

> 要約: Map（モジュール直下の関数・値）
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddMapLayer](AddMapLayer.md) | Adds a `map_layer` to the simulation entity. Registered layers are dropped when the round ends, add them again for the n |
| [RemoveMapLayer](RemoveMapLayer.md) | Removes a `map_layer` from the simulation entity. Returns an error if the layer is not registered. |
| [GetMapLayers](GetMapLayers.md) | Returns the registered map layers on the simulation entity. They are the live layers, only the concrete `member_info` is |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: 登録・優先度・値の制限・見え方の一覧は まとめ → MapLayer。
