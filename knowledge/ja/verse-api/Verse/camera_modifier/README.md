# camera_modifier

> 要約: カメラの見え方を途中で書き換えるモディファイアの基底クラスです。継承して`Evaluate`をオーバーライドすると、自分のモディファイアを作れます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
追従、ずらし、壁よけのようなよくある動きには、Fortniteが用意したモディファイアがあります。まずそちらから選びましょう。

| やりたいこと | モディファイア |
| --- | --- |
| 人や物に付いていく | [fort_attach_to_entity_camera_modifier](../../Fortnite/fort_attach_to_entity_camera_modifier/README.md) |
| プレイヤーの操作で周りを回す | [fort_boom_arm_camera_modifier](../../Fortnite/fort_boom_arm_camera_modifier/README.md) |
| 位置や向きをずらす | [fort_offset_camera_modifier](../../Fortnite/fort_offset_camera_modifier/README.md) |
| 位置を決めた値にする | [fort_set_translation_camera_modifier](../../Fortnite/fort_set_translation_camera_modifier/README.md) |
| 向きを決めた値にする | [fort_set_rotation_camera_modifier](../../Fortnite/fort_set_rotation_camera_modifier/README.md) |
| 壁にめり込ませない | [fort_collision_push_camera_modifier](../../Fortnite/fort_collision_push_camera_modifier/README.md) |
| カメラを回して相手を画面に収める | [fort_panning_framing_camera_modifier](../../Fortnite/fort_panning_framing_camera_modifier/README.md) |
| カメラを横に動かして相手を画面に収める | [fort_dolly_framing_camera_modifier](../../Fortnite/fort_dolly_framing_camera_modifier/README.md) |

自分で作るのは、「決めた高さより下へは行かせない」のように、用意されたモディファイアに無い決まりを足したいときです。

## 使い方
`Evaluate`には、ここまでのモディファイアを通したあとの[camera_state](../camera_state/README.md)が届きます。変えた物を返すと、次のモディファイアへ渡ります。次の例は、カメラが決めた高さより下がらないようにするモディファイアです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# 位置だけ変えて、残りは元の値を写す
MakeMovedState<constructor>(Source:camera_state, Location:vector3)<computes> := camera_state:
    RenderLocation := Location
    CloneCameraState<constructor>(Source)

# カメラを決めた高さより下げないモディファイア
floor_limit_modifier := class(camera_modifier):
    MinUp:float

    Evaluate<override>(InValue:camera_state)<reads>:camera_state =
        Location := InValue.RenderLocation
        if (Location.Up < MinUp):
            MakeMovedState(InValue, vector3{Left := Location.Left, Up := MinUp, Forward := Location.Forward})
        else:
            InValue

# カメラと同じentityに付ける
floor_limit_component<public> := class<final_super>(component):
    @editable
    MinUp<public>:float = 100.0

    var Added:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (Camera := Entity.GetComponent[camera_component]):
            Handle := Camera.CameraModifiers.AddModifier(floor_limit_modifier{MinUp := MinUp})
            set Added = option{Handle}

    OnEndSimulation<override>():void =
        if (Handle := Added?):
            Handle.Cancel()
        set Added = false
        (super:)OnEndSimulation()
```

`AddModifier`は列の最後に足すので、足した順に掛かります。追従してから高さを制限したいなら、追従のモディファイアを先に足します。外すときは、返ってきた`cancelable`を`Cancel`します。

1台だけに掛けるならカメラの`CameraModifiers`、すべてのカメラに掛けるなら[camera_director_component](../camera_director_component/README.md)の`PostCameraModifiers`か`PresentationCameraModifiers`に積みます。

## 動きと注意点
- `camera_state{…}`を一から作ると、書かなかった項目はデフォルトに戻ります。v44.00では、77だった投影の幅が1000になりました。上の例のように`CloneCameraState`で写してから、変える所だけ書いてください。
- `Evaluate`をオーバーライドしたモディファイアを使うと、そのカメラの計算はサーバーで行われ、結果がプレイヤーへ送られます。用意されたモディファイアだけのカメラより、反応が遅く感じられることがあります（[公式ドキュメント](https://dev.epicgames.com/documentation/fortnite/build-reusable-steps-with-the-modifier-stack-api-in-fortnite)）。素早い操作に合わせるカメラでは、用意されたモディファイアを優先します。
- 必ず`camera_modifier`を継承します。`modifier(camera_state)`を直接実装したクラスも積めますが、カメラには効きません。
- `Evaluate`は自分で呼びません。v44.00では、`fort_*`のモディファイアをVerseから呼んでも入力がそのまま返り、写していないカメラを通して呼ぶとセッションが切れました。積んで、画面で確かめます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Base class for objects that can modify the output state of a camera.
camera_modifier<native><public> := class(modifier(camera_state)):
    Evaluate<override><native_callable>(InValue:camera_state)<reads>:camera_state = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | 説明 |
| --- | --- |
| `Evaluate` | ここまでの状態を受け取り、変えた状態を返す。オーバーライドしなければ、そのまま返す。 |

## 関連
- [camera_state](../camera_state/README.md)
- [camera_modifier_stack](../camera_modifier_stack/README.md)
- [Scene Graphのカメラ](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)
