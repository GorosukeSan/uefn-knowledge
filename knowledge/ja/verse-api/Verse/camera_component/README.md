# camera_component

> 要約: カメラの物理的な本体・レンズや撮影上の特性を表す抽象コンポーネント。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Represents the physical body, lens of the camera and other cinematographic qualities, such as sensor size, aspect ratio lock/constraint, focal length, focus distance, post-process settings, etc.
camera_component<native><public> := class<final_super><abstract>(component):
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `CameraModifiers` `@editable` | `CameraModifiers<native><public>:modifier_stack(camera_state) = external {}` | Camera modifiers allow the behavior of a camera to be modified with custom logic. A camera modifier has an Evaluate function that takes in the current state of |
| `NearClippingPlaneDistance` `@editable` | `var NearClippingPlaneDistance<native><public>:?float = external {}` | Optionally override the near clipping plane distance, in centimeters. If not set then use the default settings. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [GetExitTransition](GetExitTransition.md) | Get transition to use when exiting this camera mode to transition to `DestinationCamera`. `GetExitTransition` of the out |
| [GetEnterTransition](GetEnterTransition.md) | Get transition to use when entering this camera mode from `SourceCamera`. Only used if `GetExitTransition` of `SourceCam |

## 注意点
- 実験的（`@experimental`）な機能。
