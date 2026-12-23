# orthographic_camera_component

> 要約: 平行投影のカメラ（OrthographicProjectionWidth）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Simple orthographic camera.
orthographic_camera_component<native><public> := class<final_super>(camera_component):
    @editable
    # Determines how wide the camera projects in orthographic mode, in centimeters
    var OrthographicProjectionWidth<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `OrthographicProjectionWidth` `@editable` | `var OrthographicProjectionWidth<native><public>:float = external {}` | Determines how wide the camera projects in orthographic mode, in centimeters |

## 挙動のまとめ
- 0 / -500 / 4000 を set してもそのまま読める（範囲を確かめない）（片側だけ確認（v44.00 実機））。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `orthographic_camera_component を entity に足したときの既定値` → `width=1000.000000 near=none`
- 片側だけ確認（v44.00 実機）: `orthographic の OrthographicProjectionWidth に 0 / -500 / 4000 を set して読み返す` → `w0=0.000000 wMinus500=-500.000000 w4000=4000.000000`
