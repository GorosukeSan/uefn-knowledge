# camera_mode_blend_orbit

> 要約: 回り込み（orbit）の遷移。DrivingBlend で進み方の補間を決める。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera mode blend that attempts to orbit around the camera's pivot point.
camera_mode_blend_orbit<native><public> := class<concrete>(camera_mode_blend):
    # The underlying blend used by the orbit blend. This controls how the interpolation is performed during the orbit blend.
    DrivingBlend<native><public>:camera_mode_blend = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `DrivingBlend` | `DrivingBlend<native><public>:camera_mode_blend = external {}` | The underlying blend used by the orbit blend. This controls how the interpolation is performed during the orbit blend. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `camera_mode_blend_orbit{} の DrivingBlend の既定と指定` → `defaultDriving=linear set=linear`
