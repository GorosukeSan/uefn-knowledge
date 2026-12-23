# camera_lens

> 要約: 物理カメラのレンズ（焦点距離 mm・F 値・スクイーズ・絞り羽根の数）。@experimental。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera lens settings
camera_lens<native><public> := class<computes>:
    # Focal length of the lens in millimeters.
    FocalLengthMillimeters<native><public>:float = external {}

    # Aperture of the lens in FStop.
    FStop<native><public>:float = external {}

    # Squeeze factor for anamorphic lenses.
    SqueezeFactor<native><public>:float = external {}

    # Number of blades of diaphragm.
    BladeCount<native><public>:int = external {}

    # Focus distance in centimeters. If not set, then depth of field will be disabled
    FocusDistance<native><public>:?float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `FocalLengthMillimeters` | `FocalLengthMillimeters<native><public>:float = external {}` | Focal length of the lens in millimeters. |
| `FStop` | `FStop<native><public>:float = external {}` | Aperture of the lens in FStop. |
| `SqueezeFactor` | `SqueezeFactor<native><public>:float = external {}` | Squeeze factor for anamorphic lenses. |
| `BladeCount` | `BladeCount<native><public>:int = external {}` | Number of blades of diaphragm. |
| `FocusDistance` | `FocusDistance<native><public>:?float = external {}` | Focus distance in centimeters. If not set, then depth of field will be disabled |

## 挙動のまとめ
- 既定値: 焦点距離 12 mm・F 値 2.8・スクイーズ 1・羽根 0・FocusDistance は未設定（片側だけ確認（v44.00 実機））。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `camera_lens{} の既定値` → `focal=12.000000 fstop=2.800000 squeeze=1.000000 blades=0`
- 片側だけ確認（v44.00 実機）: `camera_lens の全フィールドを指定して読む・FocusDistance の既定` → `focal=35.000000 fstop=1.200000 squeeze=2.000000 blades=7 focus=250.000000 defaultFocus=none`
- 片側だけ確認（v44.00 実機）: `camera_lens に負の焦点距離・F 値 0・羽根 -1 を入れて読む・Clone` → `negativeFocal=-10.000000 fstop0=0.000000 bladesMinus1=-1 clone=-10.000000/-1`
