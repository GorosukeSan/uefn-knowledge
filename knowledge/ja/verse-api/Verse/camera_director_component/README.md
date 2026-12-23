# camera_director_component

> 要約: カメラの選択と、有効なカメラが変わるときのブレンドを担当するコンポーネント（`camera_component` を継承）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Responsible for selecting a camera and blending when the active camera changes.
# The execution of the camera director is split into multiple layers.
# 
# * The Pre-Camera layer - These modifiers run before everything else and allow default values to be set before the rest of the camera system evaluates.
# * The Main layer - The camera_component with the highest priority (defined by the priority given to AddCamera) executes here.
# * The Post-Camera layer - These modifiers run on the accumulated result of the PreCamera and Main layers. This layer runs after any blending that may occur between active cameras, if we are currently transitioning between active camera_components. Intended to be the final Gameplay state of the camera system.
# * The Presentation layer - These modifiers run on the accumulated result of the PreCamera, Main layer and Post-Camera layers. Intended for cosmetic effects like camera shake, that don't affect gameplay.
# 
# Since a camera_director_component is a camera_component, camera directors can be nested.
# If the active camera is a camera director, then each layer of the entire active camera system will be evaluated in order.
# The entire Pre-Camera layer of all directors will evaluate, starting with the outermost director.
# The active camera of the innermost director will then evaluate.
# The entire Post-Camera layer of all directors will evaluate, starting with the outermost director.
# The entire Presentation layer of all directors will evaluate, starting with the outermost director.
# 
# The CameraModifiers modifier stack that a camera_director_component inherits from camera_component never runs on the cameras added to the director.
# It only defines the camera that a nested director shows while it has no active camera. That camera starts from the global transform of the director's entity.
# A director that isn't nested, such as a player's own director, returns control to the game's own camera when it has no cameras, so its CameraModifiers have no effect.
# To apply modifiers to every camera a director shows, add them to PostCameraModifiers or PresentationCameraModifiers instead.
camera_director_component<native><public> := class<final_super>(camera_component):
    @editable
    @available {MinUploadedAtFNVersion := 4230}
    # Modifier stack containing modifiers that should run on the Pre-Camera layer before any camera_components are evaluated.
    # Useful for setting default values that you want to be shared by the entire camera system.
    PreCameraModifiers<native><public>:modifier_stack(camera_state) = external {}

    @editable
    @available {MinUploadedAtFNVersion := 4230}
    # Modifier stack containing modifiers that should run after the Pre-Camera and Main layers (the active camera_component) have been evaluated.
    # In the case where we are blending between cameras, the Post Camera modifiers will run on the blended output state after all blending cameras have been evaluated.
    # The Post Camera layer is useful for modifiers that you don't want to run multiple times when blending. Such as collision detection, or weapon recoil.
    PostCameraModifiers<native><public>:modifier_stack(camera_state) = external {}

    @editable
    @available {MinUploadedAtFNVersion := 4230}
    # Modifier stack containing modifiers that should run after the Pre-Camera, Main and Post-Camera layers.
    # The Presentation layer is intended to be used for purely cosmetic effects like camera shake. In future the intention is that you can use the PostCameraModifiers layer to define the "Gameplay" state of the camera system (for uses like aiming and character movement).
    # Purely cosmetic effects that you don't want to affect the player's aim or movement direction can live in the Presentation layer.
    PresentationCameraModifiers<native><public>:modifier_stack(camera_state) = external {}

    # Add a camera to the director. The camera with the highest priority will be chosen to be the active camera.
    # Fails if:
    #  * `Camera` is not added to an entity.
    #  * The entity `Camera` is attached to is not in the scene.
    #  * Adding `Camera` would (directly or indirectly) result in this `camera_director_component` being recursively added to itself.
    # Since a `camera_director_component` is a `camera_component`, camera directors can be nested to support more complex scenarios.
    AddCamera<native><public>(Camera:camera_component, Priority:rational)<transacts><decides>:cancelable
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 宣言 | digest の説明 |
| --- | --- | --- |
| `PreCameraModifiers` `@editable` | `PreCameraModifiers<native><public>:modifier_stack(camera_state) = external {}` | Modifier stack containing modifiers that should run on the Pre-Camera layer before any camera_components are evaluated. Useful for setting default values that y |
| `PostCameraModifiers` `@editable` | `PostCameraModifiers<native><public>:modifier_stack(camera_state) = external {}` | Modifier stack containing modifiers that should run after the Pre-Camera and Main layers (the active camera_component) have been evaluated. In the case where we |
| `PresentationCameraModifiers` `@editable` | `PresentationCameraModifiers<native><public>:modifier_stack(camera_state) = external {}` | Modifier stack containing modifiers that should run after the Pre-Camera, Main and Post-Camera layers. The Presentation layer is intended to be used for purely |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AddCamera](AddCamera.md) | Add a camera to the director. The camera with the highest priority will be chosen to be the active camera. Fails if: * ` |

## 挙動のまとめ
- プレイヤーのディレクターは player（agent）の entity に 1 つだけ付いている（`P.FindDescendantComponents(camera_director_component)` が 1 件、その `Entity` は player 自身）（片側だけ確認（v44.00 実機））。
- プレイヤーのディレクターの `NearClippingPlaneDistance` は `false`、Pre / Post には何も積まれていない（入力 Up=1 をそのまま返す）。
- Pre に +1、Post に +10、Presentation に +100 を積んで各 stack を Evaluate すると 2 / 11 / 101（各 stack は自分の modifier だけを通す）（片側だけ確認（v44.00 実機））。

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `director の Pre / Post / Presentation に +1 / +10 / +100 を積み、それぞれの stack を Evaluate（入力 Up=1）` → `pre=2.000000 post=11.000000 presentation=101.000000 own=111.000000`
- 片側だけ確認（v44.00 実機）: `プレイヤーのディレクターの NearClippingPlaneDistance と、既に積まれている Pre / Post の効果（入力 Up=1）` → `n=1 near=none pre=1.000000 post=1.000000`
