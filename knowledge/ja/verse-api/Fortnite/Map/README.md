# Map（モジュール直下の関数・値）

> 要約: Map（モジュール直下の関数・値）
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddMapLayer](AddMapLayer.md) | simulation entityに`map_layer`を追加する。登録したレイヤーはラウンド終了時に破棄されるので、次のラウンドでは追加し直す。レイヤーがすでに登録されているか、entityがワールドにない場合はエラーを返す。 |
| [RemoveMapLayer](RemoveMapLayer.md) | simulation entityから`map_layer`を取り除く。レイヤーが登録されていない場合はエラーを返す。 |
| [GetMapLayers](GetMapLayers.md) | simulation entityに登録されているmap layerを返す。返るのは生きているレイヤーそのもので、具体的な`member_info`の型だけが消去される。 |

## 実機での挙動
- v44.00: 登録・優先度・値の制限・見え方の一覧は まとめ → MapLayer。
