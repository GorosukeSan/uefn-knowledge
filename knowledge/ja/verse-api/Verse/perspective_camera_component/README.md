# perspective_camera_component

> 要約: 透視投影のカメラ（FieldOfView、ラジアン）。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Simple perspective camera.
perspective_camera_component<native><public> := class<final_super>(camera_component):
    @editable
    # Horizontal field of view in radians, specified for an aspect ratio of 16:9. This is then used to calculate an effective horizontal field of view for the display’s real aspect ratio.
    # If for example the screen is an ultrawide (21:9, or 32:9 being common ultrawide aspect ratios), then in practice the actual horizontal field of view will be wider.
    # This is known as the Hor+ view scaling method and is generally accepted to be the best solution for ultrawide displays.
    var FieldOfView<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `FieldOfView` `@editable` | `var FieldOfView<native><public>:float = external {}` | Horizontal field of view in radians, specified for an aspect ratio of 16:9. This is then used to calculate an effective horizontal field of view for the display |

## 挙動のまとめ
- `FieldOfView` はラジアン（16:9 の水平画角）。既定は 1.570796（π/2 = 90 度）（確認済み（v44.00 実機））。
- プレイヤーのディレクターに入れると `GetViewLocation` が変わった。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `perspective_camera_component を entity に足したときの既定値` → `fov=1.570796 near=none`
- 片側だけ確認（v44.00 実機）: `別の作り方: FieldOfView を π/3 で初期化して読む。度のような 90 と、1.0、負の値を set して読み戻す（ラジアンなら 90 は範囲外）` → `init pi/3=1.047198 | set 90.0 (degree-like)=90.000000 | set 1.0=1.000000 | set -1.0=-1.000000`
- 片側だけ確認（v44.00 実機）: `別の観察: 足す前と足した後、別の entity の 2 つ目で読み、π/2 と 90 のどちらとの差が 0 になるか` → `beforeAdd=1.570796 afterAdd=1.570796 minusHalfPi=0.000000 | second entity=1.570796 minusHalfPi=0.000000 | minus90=-88.429204`
- 片側だけ確認（v44.00 実機）: `perspective の FieldOfView に 0 と 10（ラジアンとしては範囲外）を set して読み返す` → `fov0=0.000000 fov10=10.000000`

## 注意点
- FieldOfView の既定値は 1.570796（π/2 ラジアン）で、度ではない。
