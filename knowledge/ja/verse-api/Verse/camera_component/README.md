# camera_component

> 要約: カメラの物理的な本体・レンズや撮影上の特性を表す抽象コンポーネント。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Represents the physical body, lens of the camera and other cinematographic qualities, such as sensor size, aspect ratio lock/constraint, focal length, focus distance, post-process settings, etc.
camera_component<native><public> := class<final_super><abstract>(component):
    @editable
    # Camera modifiers allow the behavior of a camera to be modified with custom logic.
    # A camera modifier has an Evaluate function that takes in the current state of the camera (taking into account all previously executed modifiers) and returns the desired output camera state
    CameraModifiers<native><public>:modifier_stack(camera_state) = external {}

    @editable
    # Optionally override the near clipping plane distance, in centimeters. If not set then use the default settings.
    var NearClippingPlaneDistance<native><public>:?float = external {}

    # Get transition to use when exiting this camera mode to transition to `DestinationCamera`. `GetExitTransition` of the outgoing `camera_component` will always take precedence over the `GetEnterTransition` of the incoming `camera_component`.
    # Fails if this camera does not provide an exit transition, in which case the transition returned by `GetEnterTransition` of the incoming `camera_component` is used.
    # The default implementation always fails, which is expected to be the most typical use case. Override this function to successfully return a `camera_transition` if you want to explicitly control how this camera transitions out to another.
    GetExitTransition<native_callable><public>(DestinationCamera:camera_component)<transacts><decides>:camera_transition = external {}

    # Get transition to use when entering this camera mode from `SourceCamera`. Only used if `GetExitTransition` of `SourceCamera` fails.
    # Fails if this camera does not provide an enter transition, in which case the camera system instantly transitions to this `camera_component` without a blend.
    # The default implementation never fails, and returns a `camera_transition` with a quick linear blend.
    GetEnterTransition<native_callable><public>(SourceCamera:camera_component)<transacts><decides>:camera_transition = external {}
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

## 挙動のまとめ
- `NearClippingPlaneDistance:?float` の既定は 4 種とも `false`（未設定 = 既定の設定を使う）（片側だけ確認（v44.00 実機））。
- `NearClippingPlaneDistance` は `option{5.0}` / `option{-3.0}` / `false` をそのまま読み返せた。負の値も弾かない（片側だけ確認（v44.00 実機））。
- 1 つの entity に perspective と orthographic を 1 回の AddComponents で両方渡すと、camera_component は 1 つしか付かず、後の orthographic は `GetComponent` で見つからない（片側だけ確認（v44.00 実機）。同じ型の系統は 1 entity に 1 つ）。
- component が持つ `CameraModifiers` の `Evaluate` は、入力の RenderLocation をカメラの entity の位置で置き換えて返した（入力 Up=1 → entity の位置 (0, 2000, -800)）（片側だけ確認（v44.00 実機））。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `4 種のカメラの NearClippingPlaneDistance の既定値` → `persp=none ortho=none phys=none director=none`
- 片側だけ確認（v44.00 実機）: `perspective の NearClippingPlaneDistance に 5 / -3 / false を set して読み返す` → `set5=5.000000 setMinus3=-3.000000 setFalse=none`
- 片側だけ確認（v44.00 実機）: `perspective の CameraModifiers（component が持つ stack）に Up+100 を積んで Evaluate（入力 Up=1）` → `empty=(0.000000,2000.000000,-800.000000) withShift=(0.000000,2000.000000,-800.000000) afterCancel=(0.000000,2000.000000,-800.000000)`
- 片側だけ確認（v44.00 実機）: `entity に付いた camera_component の数と、4 種のキャスト` → `cameraComponentsOnEntity=1 isCam0=t directorIsCam=t perspIsDirector=f`
- 片側だけ確認（v44.00 実機）: `1 つの entity に perspective と orthographic を両方 AddComponents` → `sameEntityTwoKinds cameraComponents=1 getPersp=t getOrtho=f`
