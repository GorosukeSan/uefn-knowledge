# map_appearance
> 要約: 地図の見た目をまとめた物です。拡大の度合い、形、回転、濃さを決めます。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

## 使いどころ
変えたい項目だけを書いて、[map_layer](../map_layer/README.md)の`Appearance`に入れます。書かなかった項目はデフォルトの値です。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/UI/Map }

# 拡大を2倍にして、少し薄く見せる
ShowFaintMap(Layer:map_layer(has_map_member_info)):void =
    set Layer.Appearance = map_appearance:
        Zoom := map_zoom_fixed{Factor := 2.0}
        Opacity := 0.6
```

項目ごとに混ざることはなく、丸ごと入れ替わります。今の濃さを残して拡大だけ変えたいなら、`Opacity := Layer.Appearance.Opacity`のように写します。

1人だけ違う見た目にするときは、その人のメンバー情報（`has_map_member_info`の`Appearance`）に入れます。

## 動きと注意点
- `Opacity`が0より小さいと見えなくなり、1より大きくても1と同じ濃さです。読み返すと、丸める前の数がそのまま返ります（v44.00）。
- `Zoom`の倍率が0以下、または濃さが`NaN`だと、見た目全体の設定が無視されます。
- `Shape`を`Circular`にしても、v44.00のミニマップは四角のままでした。`RotationMode`を`On`にした場合も、地図は回らず矢印だけが回りました。円形や回転に頼った画面にする前に、実際の表示を確かめてください。
- `WalkingOpacity`を0.1にして走っても、v44.00のミニマップの濃さは変わって見えませんでした。
- `MaskedMaterial`で切り抜けるのは、テクスチャの地図です。ワールドを写す地図には効きません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Complete appearance of the map. The winning layer supplies all of it.
map_appearance<native><public> := struct<concrete><computes>:
    @available {MinUploadedAtFNVersion := 4400}
    # How zoomed in the minimap is.
    Zoom<native><public>:map_zoom = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Shape of the minimap panel.
    Shape<native><public>:map_shape = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Whether the minimap rotates with the player.
    RotationMode<native><public>:map_rotation_mode = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Opacity of the map. The valid range is between `0.0` and `1.0`, other values are clamped. An appearance with a `NaN`, `Inf` or `-Inf` opacity is ignored when set on a layer.
    Opacity<native><public>:float = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Whether the game info panel on the full screen map is shown.
    ShowInfoPanel<native><public>:logic = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Opacity of the map while the character is moving. The valid range is between `0.0` and `1.0`, other values are clamped. An appearance with a `NaN`, `Inf` or `-Inf` walking opacity is ignored when set on a layer. Unset keeps the default opacity.
    WalkingOpacity<native><public>:?float = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Material masking the map image. Unset applies no mask. The live capture ignores it.
    MaskedMaterial<native><public>:?material = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Zoom` | `map_zoom` | 拡大の度合い。デフォルトは5倍（[map_zoom_fixed](../map_zoom_fixed/README.md)）。 |
| `Shape` | `map_shape` | ミニマップの形（[map_shape](../map_shape/README.md)）。 |
| `RotationMode` | `map_rotation_mode` | 向きに合わせて回すか（[map_rotation_mode](../map_rotation_mode/README.md)）。 |
| `Opacity` | `float` | 濃さ。0〜1。 |
| `ShowInfoPanel` | `logic` | 全体マップで、ゲーム情報の欄を出すか。 |
| `WalkingOpacity` | `?float` | 動いている間の濃さ。`false`なら変えない。 |
| `MaskedMaterial` | `?material` | 地図を切り抜くマテリアル。 |
