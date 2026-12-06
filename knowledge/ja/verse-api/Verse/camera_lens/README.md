# camera_lens

> 要約: 物理カメラのレンズ（焦点距離 mm・F 値・スクイーズ・絞り羽根の数）。@experimental。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera lens settings
camera_lens<native><public> := class<computes>:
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

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `camera_lens{} の既定値` → `focal=12.000000 fstop=2.800000 squeeze=1.000000 blades=0`
