# map_appearance

> 要約: Complete appearance of the map. The winning layer supplies all of it.
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/UI/Map`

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
| `Zoom` | `Zoom<native><public>:map_zoom = external {}` | How zoomed in the minimap is. |
| `Shape` | `Shape<native><public>:map_shape = external {}` | Shape of the minimap panel. |
| `RotationMode` | `RotationMode<native><public>:map_rotation_mode = external {}` | Whether the minimap rotates with the player. |
| `Opacity` | `Opacity<native><public>:float = external {}` | Opacity of the map. The valid range is between `0.0` and `1.0`, other values are clamped. An appearance with a `NaN`, `Inf` or `-Inf` opacity is ignored when se |
| `ShowInfoPanel` | `ShowInfoPanel<native><public>:logic = external {}` | Whether the game info panel on the full screen map is shown. |
| `WalkingOpacity` | `WalkingOpacity<native><public>:?float = external {}` | Opacity of the map while the character is moving. The valid range is between `0.0` and `1.0`, other values are clamped. An appearance with a `NaN`, `Inf` or `-I |
| `MaskedMaterial` | `MaskedMaterial<native><public>:?material = external {}` | Material masking the map image. Unset applies no mask. The live capture ignores it. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Appearance を Opacity 2・-1・NaN、Zoom Factor 0・NaN・2 で set → 読み返し。既定の Appearance の値` → `default zoom=fixed(5.000000) op=1.000000 info=1 | op2=2.000000 | op-1=-1.000000 | opNaN=-1.000000 zoom=fixed(2.000000) | zoom0: fixed(2.000000) op=-1.000000 | zoomNaN: fixed(2.000000) op=-1.000000 | zoom3: fixed(3.000000) op=0.500000`
- 確認済み（v44.00 実機、読み返しと画面）: 画面での効果: Zoom 1・5・10 と full_frame で写る広さが変わる。Opacity 0.3 で透け、5 は 1 と同じ、-1 は消える。読み返しの値は丸められない。
- 片側だけ確認（v44.00 実機）: Shape の Circular・RotationMode の On は、ミニマップの画面に違いが出なかった（目視のみ）。
- 片側だけ確認（v44.00 実機）: MaskedMaterial はテクスチャの地図に重なり、map_capture_source の地図では無視された（目視のみ）。
- 片側だけ確認（v44.00 実機）: `map_appearance の各フィールドと map_source の種類を 14 秒ずつ出して撮影（時刻表つき）` → `steps=2 addErrors=0`
- 片側だけ確認（v44.00 実機）: WalkingOpacity を 0.1 にして走っている間のミニマップは、未設定のときと同じ濃さに見えた（目視のみ）。全体マップでの違いは見ていない。
