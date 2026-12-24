# map_shape
> 要約: ミニマップの枠の形を選ぶ値です。[map_appearance](../map_appearance/README.md)の`Shape`に入れます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使いどころ
v44.00のセッションでは、`Circular`にしてもミニマップは四角のままで、`Square`と見分けが付きませんでした。円形でないと困る画面なら、テクスチャの地図に[map_appearance](../map_appearance/README.md)の`MaskedMaterial`を重ねて丸く切り抜く方法があります。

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

## 値
| 値 | 説明 |
| --- | --- |
| `Default` | 本人の設定に任せる。 |
| `Square` | 四角。 |
| `Circular` | 円。 |
