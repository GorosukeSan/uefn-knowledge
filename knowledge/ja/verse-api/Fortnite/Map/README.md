# Map（モジュール直下の関数・値）
> 要約: ミニマップと全体マップを、Verseから人ごとに差し替えるためのモジュールです。地図の1枚1枚が[map_layer](../map_layer/README.md)で、ここの関数で登録します。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 型の役割
| 決めること | 型 |
| --- | --- |
| 何を映すか | [map_source](../map_source/README.md)の仲間（ワールドの実写、テクスチャ、マテリアル） |
| どう見せるか | [map_appearance](../map_appearance/README.md)（拡大、形、濃さ） |
| 誰に見せるか | [agent_group](../../Verse/agent_group/README.md)と`has_map_member_info` |
| 上の3つをまとめた1枚 | [map_layer](../map_layer/README.md) |

場所ごとに地図の範囲を変えるだけなら、[map_controller_device](../map_controller_device/README.md)を置く方が簡単です。人によって違う地図を見せる、途中で絵を差し替える、といったときにこちらを使います。

## 登録と取り外し
`Entity.AddMapLayer(Layer)`で登録します。どのentityから呼んでも、登録先はsimulation entityの1か所です。そのため、呼んだentityを消しても地図は残ります。片付けるには、別のentityからでもよいので`RemoveMapLayer`を呼びます（v44.00）。

登録は、次の場合にエラーを返します。

- entityがまだワールドに入っていない
- 同じ`map_layer`を、すでに登録している

ラウンドが終わると、登録した地図は全部捨てられます。1回だけ登録する作りだと2ラウンド目から元の地図に戻るので、ラウンドの始まりごとに登録します。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Adds a `map_layer` to the simulation entity. Registered layers are dropped when the round ends, add them again for the next round. Returns an error if the layer is already registered or the entity is not in a world.
(Entity:entity).AddMapLayer<native><public>(Layer:map_layer(has_map_member_info)):result(void, add_map_layer_error)

@available {MinUploadedAtFNVersion := 4400}
# Removes a `map_layer` from the simulation entity. Returns an error if the layer is not registered.
(Entity:entity).RemoveMapLayer<native><public>(Layer:map_layer(has_map_member_info)):result(void, remove_map_layer_error)

@available {MinUploadedAtFNVersion := 4400}
# Returns the registered map layers on the simulation entity. They are the live layers, only the concrete `member_info` is erased.
(Entity:entity).GetMapLayers<native><public>()<reads>:[]map_layer(has_map_member_info)
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddMapLayer`（拡張） | 地図を登録する。できなければエラーを返す。 |
| `RemoveMapLayer`（拡張） | 登録を外す。登録していなければエラーを返す。 |
| `GetMapLayers`（拡張） | 登録されている地図をすべて返す。 |

## 関連
- [マップのVerse API（サンプル全体）](../../../uefn/03_UI_Presentation/MapVerseApi.md)
