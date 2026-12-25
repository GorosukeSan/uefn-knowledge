# camera_director_component

> 要約: どのカメラを画面に出すかを、優先度で決めるcomponentです。プレイヤーごとに一つあり、`AddCamera[]`でカメラを渡すとその人の画面が切り替わります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
Scene Graphのカメラを画面に出すときは、必ずここを通ります。自分で`entity`に付ける必要は普段なく、プレイヤーが最初から持っている物を探して使います。

すべてのカメラに揺れや壁よけを掛けたいときも、カメラ1台ずつではなくここへ積みます。

## 使い方
調べるとしばらく景色を見せてくれる、展望台の例です。カメラと[interactable_component](../interactable_component/README.md)を付けた`entity`に、この`component`も付けます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

lookout_component<public> := class<final_super>(component):
    @editable
    ShowSeconds<public>:float = 5.0

    # 大きいほうが画面に出る
    @editable
    CameraPriority<public>:int = 10

    OnSimulate<override>()<suspends>:void =
        if (Interactable := Entity.GetComponent[interactable_component]):
            loop:
                Agent := Interactable.SucceededEvent.Await()
                spawn{ShowTo(Agent)}

    ShowTo(Agent:agent)<suspends>:void =
        if:
            Camera := Entity.GetComponent[camera_component]
            Director := GetDirector[Agent]
            Handle := Director.AddCamera[Camera, CameraPriority]
        then:
            defer:
                Handle.Cancel()
            Sleep(ShowSeconds)

    # プレイヤーのディレクターは、agentの子孫に一つだけある
    GetDirector(Agent:agent)<transacts><decides>:camera_director_component =
        first:
            Director : Agent.FindDescendantComponents(camera_director_component)
```

`AddCamera[]`が返す`cancelable`は、そのカメラを外すときに使います。捨ててしまうと外せなくなるので、時間で戻すなら上のように`defer`で、イベントで戻すならプレイヤーごとのmapに持っておきます。残ったカメラが無くなると、Fortniteの標準のカメラに戻ります。

### 優先度を決める
いちばん大きい優先度のカメラが画面に出ます。普段の視点を0、エリアの視点を10、演出を100のように間を空けておくと、演出が終わって`Cancel`したときに、残った中でいちばん高い視点へ自然に戻ります。型は`rational`なので、`int`はそのまま渡せて、負の数や`1/2`も使えます。

### すべてのカメラにモディファイアを掛ける
モディファイア（[camera_modifier](../camera_modifier/README.md)）は、目的に合う層へ`AddModifier`で積みます。上から順に計算されます。

| 層 | 向いている物 |
| --- | --- |
| `PreCameraModifiers` | すべてのカメラに共通の初期値 |
| （出ているカメラの`CameraModifiers`） | そのカメラだけの追従や構図 |
| `PostCameraModifiers` | 壁よけや武器の反動。切り替え中のブレンドが終わった結果に1回だけ掛かる |
| `PresentationCameraModifiers` | 画面の揺れなど、見た目だけの物 |

## 動きと注意点
- `AddCamera[]`が失敗するのは、カメラが`entity`に付いていない、その`entity`がシーンにいない、ディレクターの中に自分自身が入ってしまう、のどれかです。実行時にカメラを作るときは、`AddEntities`でシーンに入れてから渡します。
- ディレクターの`CameraModifiers`は、足したカメラには掛かりません。入れ子にしたディレクターが、出すカメラを持っていないときの写り方を決めるだけなので、プレイヤーのディレクターに積んでも何も起きません。
- v44.00で優先度100のカメラを足すと、0.5秒後には`fort_character`の`GetViewLocation()`も変わっていました。視点の位置を使う処理は、カメラを切り替えた影響を受けます。
- 同じカメラを2回足すと、`cancelable`も2つ返り、両方を`Cancel`するまでカメラが残ります。足し直すときは、先に前の分を`Cancel`しておくと安全です。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `PreCameraModifiers` `@editable` | `modifier_stack(camera_state)` | どのカメラよりも先に計算する層。 |
| `PostCameraModifiers` `@editable` | `modifier_stack(camera_state)` | カメラとブレンドのあとに計算する層。 |
| `PresentationCameraModifiers` `@editable` | `modifier_stack(camera_state)` | 最後に計算する、見た目だけの層。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `AddCamera` | カメラを優先度付きで足し、外すための`cancelable`を返す。足せなければ失敗する。 |

## 関連
- [camera_component](../camera_component/README.md)
- [Scene Graphのカメラ](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)
- [視点の切り替え（learn.gorosuke.net）](https://learn.gorosuke.net/component-docs/camera/camera-director-component/)
