# map_source
> 要約: 地図に「何を」「どの範囲で」映すかを表す型の、元になる型です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使いどころ
実際に作るのは次の3つのどれかで、[map_layer](../map_layer/README.md)の`View`に入れます。

| 型 | 映る物 | 向いている使い方 |
| --- | --- | --- |
| [map_capture_source](../map_capture_source/README.md) | 真上から見た、今のワールド | 建物が増減する島、手間をかけたくないとき |
| [map_texture_source](../map_texture_source/README.md) | 用意した画像 | 手描きの地図、暗い洞窟 |
| [map_material_source](../map_material_source/README.md) | マテリアル | 動く地図、半透明の地図 |

どれも`Center`と`Width`を持ち、画像がワールドのどこに当たるかを決めます。ここがずれると、プレイヤーの矢印が絵と違う場所に出ます。

`Width`が0以下のときや、計算を誤って`NaN`が入ったときは、入れても無視されて前の地図のままです（v44.00）。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Center` | `(/Verse.org/SpatialMath:)vector3` | 範囲の中心（ワールドの位置）。 |
| `Width` | `float` | 正方形の一辺の長さ（cm）。 |
