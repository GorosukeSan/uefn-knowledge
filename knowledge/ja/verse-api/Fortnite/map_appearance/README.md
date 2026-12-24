# map_appearance

> 要約: マップの見た目一式。優先度で勝ったレイヤーがすべてを提供する。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/UI/Map`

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
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `Zoom` | `Zoom<native><public>:map_zoom = external {}` | ミニマップのズーム具合。 |
| `Shape` | `Shape<native><public>:map_shape = external {}` | ミニマップのパネルの形。 |
| `RotationMode` | `RotationMode<native><public>:map_rotation_mode = external {}` | ミニマップがプレイヤーに合わせて回転するかどうか。 |
| `Opacity` | `Opacity<native><public>:float = external {}` | マップの不透明度。有効な範囲は`0.0`〜`1.0`で、それ以外の値は範囲内に制限される。不透明度が`NaN`、`Inf`、`-Inf`の見た目は、レイヤーに設定しても無視される。 |
| `ShowInfoPanel` | `ShowInfoPanel<native><public>:logic = external {}` | 全画面マップのゲーム情報パネルを表示するかどうか。 |
| `WalkingOpacity` | `WalkingOpacity<native><public>:?float = external {}` | キャラクターが移動している間のマップの不透明度。有効な範囲は`0.0`〜`1.0`で、それ以外の値は範囲内に制限される。歩行時の不透明度が`NaN`、`Inf`、`-Inf`の見た目は、レイヤーに設定しても無視される。未設定なら標準の不透明度のまま。 |
| `MaskedMaterial` | `MaskedMaterial<native><public>:?material = external {}` | マップ画像をマスクするmaterial。未設定ならマスクしない。ライブキャプチャーはこれを無視する。 |

## 実機での挙動
- v44.00: `Appearance を Opacity 2・-1・NaN、Zoom Factor 0・NaN・2 で set → 読み返し。既定の Appearance の値` → `default zoom=fixed(5.000000) op=1.000000 info=1 | op2=2.000000 | op-1=-1.000000 | opNaN=-1.000000 zoom=fixed(2.000000) | zoom0: fixed(2.000000) op=-1.000000 | zoomNaN: fixed(2.000000) op=-1.000000 | zoom3: fixed(3.000000) op=0.500000`
- v44.00: 画面での効果: Zoom 1・5・10 と full_frame で写る広さが変わる。Opacity 0.3 で透け、5 は 1 と同じ、-1 は消える。読み返しの値は丸められない。
- v44.00: Shape の Circular・RotationMode の On は、ミニマップの画面に違いが出なかった（目視のみ）。
- v44.00: MaskedMaterial はテクスチャの地図に重なり、map_capture_source の地図では無視された（目視のみ）。
- v44.00: `map_appearance の各フィールドと map_source の種類を 14 秒ずつ出して撮影（時刻表つき）` → `steps=2 addErrors=0`
- v44.00: WalkingOpacity を 0.1 にして走っている間のミニマップは、未設定のときと同じ濃さに見えた（目視のみ）。全体マップでの違いは見ていない。
