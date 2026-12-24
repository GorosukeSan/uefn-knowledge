# camera_component

> 要約: Scene Graphのカメラすべての基底クラスです。置いた位置と向きから景色を写し、ほかのカメラとの切り替わり方もここで決めます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
固定視点や見せ場のように、Fortniteの標準とは違う所から写したいときに使います。このクラスは`abstract`なので、`entity`に付けるのは次のどれかです。

| 写し方 | component |
| --- | --- |
| 遠くの物ほど小さく写る、普通のカメラ | [perspective_camera_component](../perspective_camera_component/README.md) |
| 遠近を付けずに写す（見下ろし、横スクロール） | [orthographic_camera_component](../orthographic_camera_component/README.md) |
| 焦点距離やセンサーの大きさで画角を決める | [physical_camera_component](../physical_camera_component/README.md) |

コードを書かずに固定点や一人称へ切り替えるだけなら、カメラのデバイス（[gameplay_camera_device](../../Fortnite/gameplay_camera_device/README.md)）でも足ります。

## 使い方
カメラは、置いただけでは画面に出ません。プレイヤーの[camera_director_component](../camera_director_component/README.md)に`AddCamera[]`で渡すと、そのプレイヤーの画面に写ります。

切り替わり方を変えるには、カメラを継承して`GetEnterTransition`と`GetExitTransition`をオーバーライドします。次のカメラは、入るときは1秒かけてなめらかに寄り、ほかのカメラへ出るときは一瞬で切り替わります。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 見せ場に置くカメラ。perspective_camera_componentの代わりにentityへ付ける
reveal_camera_component<public> := class(perspective_camera_component):
    @editable
    EnterSeconds<public>:float = 1.0

    # ほかのカメラから、このカメラへ入るとき
    GetEnterTransition<override>(SourceCamera:camera_component)<transacts><decides>:camera_transition =
        camera_transition{Blend := camera_mode_blend_smoothstep{}, Duration := EnterSeconds}

    # このカメラから、ほかのカメラへ出るとき
    GetExitTransition<override>(DestinationCamera:camera_component)<transacts><decides>:camera_transition =
        camera_transition{Blend := camera_mode_blend_pop{}, Duration := 0.0}
```

この二つは自分で呼ぶ関数ではなく、切り替わるときにカメラの仕組みから呼ばれます。決まる順番は次のとおりです。

1. 出ていくカメラの`GetExitTransition`が成功すれば、それを使います。
2. 失敗したら、入ってくるカメラの`GetEnterTransition`を使います。
3. それも失敗したら、ブレンドせずに切り替わります。

オーバーライドしなければ、出る側はいつも失敗し、入る側は0.2秒の`camera_mode_blend_linear`を返します。つまり、普段は入ってくるカメラが決めます。出る側をオーバーライドすると行き先のカメラの設定より優先されるので、「このカメラから出るときは必ずこうしたい」という場合だけにしてください。引数のカメラを見れば、相手ごとに切り替わり方を分けることもできます。

### 見え方をあとから加工する
追従、揺れ、壁よけなどは`CameraModifiers`にモディファイアを積んで作ります。モディファイアの選び方は[camera_modifier](../camera_modifier/README.md)にまとめています。

## 動きと注意点
- 一つの`entity`に付くカメラは一つです。v44.00でperspectiveとorthographicを一緒に`AddComponents`へ渡すと、付いたのはperspectiveだけでした。写し方を切り替えたいときは、`entity`を分けます。
- `NearClippingPlaneDistance`は、これより手前の物を写さない距離（cm）です。`false`ならデフォルトの設定になり、v44.00ではどのカメラも最初は`false`でした。負の値もそのまま入ってしまうので、計算した値を入れるなら0より大きいことを確かめておきます。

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
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CameraModifiers` `@editable` | `modifier_stack(camera_state)` | このカメラの見え方を順に加工するモディファイアの列。 |
| `NearClippingPlaneDistance` `@editable` | `?float` | これより手前を写さない距離（cm）。`false`ならデフォルトの設定。 |

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetEnterTransition` | ほかのカメラから入るときの切り替わり方を返す。オーバーライドして使う。 |
| `GetExitTransition` | ほかのカメラへ出るときの切り替わり方を返す。オーバーライドして使う。 |

## 関連
- [camera_transition](../camera_transition/README.md)
- [Scene Graphのカメラ](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)
- [カメラの公開可否と選び方](../../../uefn/04_Gameplay_Platform/CameraDevicesForPublishing.md)
