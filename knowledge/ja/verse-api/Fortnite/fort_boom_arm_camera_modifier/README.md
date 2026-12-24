# fort_boom_arm_camera_modifier

> 要約: カメラを腕の先に付けたように後ろへ引いて、プレイヤーの操作で周りを回せるようにするモディファイアです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
三人称カメラの中心になるモディファイアです。視点を回さなくてよいなら、[fort_offset_camera_modifier](../fort_offset_camera_modifier/README.md)でずらすだけで足ります。

## 使い方
「付いていく → 腕で引く → 壁を避ける」の順に積むと、三人称カメラになります。次の例は、呼んだ人の視点を、一定時間だけ6 m後ろのカメラに替えます。追う相手が人ごとに違うので、カメラもその人の分を作ります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/SceneGraphCameras }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

wide_view_component<public> := class<final_super>(component):
    @editable
    BackCentimeters<public>:float = 600.0

    @editable
    UpCentimeters<public>:float = 150.0

    # ボタンやアイテムの処理から呼ぶ
    ShowFor<public>(Agent:agent, Seconds:float)<suspends>:void =
        if:
            Target := Agent.GetFortCharacter[].GetEntity[]
            Director := GetDirector[Agent]
        then:
            CameraEntity := entity{}
            Camera := perspective_camera_component{Entity := CameraEntity}
            CameraEntity.AddComponents(array{Camera})
            # モディファイアより先に、entityをシーンに入れる
            Entity.AddEntities(array{CameraEntity})
            defer:
                CameraEntity.RemoveFromParent()
            # シーンに入るのを待つ。待たずに積むと効かない
            Sleep(0.0)
            AddParts(Camera, Target)
            if (Handle := Director.AddCamera[Camera, 10]):
                defer:
                    Handle.Cancel()
                Sleep(Seconds)

    AddParts(Camera:camera_component, Target:entity):void =
        Follow := fort_attach_to_entity_camera_modifier:
            TargetEntity := Target
            ShouldFollowTranslation := true
            ShouldFollowOrientation := false
        Arm := fort_boom_arm_camera_modifier:
            BoomOffset := vector3{Forward := -BackCentimeters, Up := UpCentimeters}
        Push := fort_collision_push_camera_modifier:
            IgnoreEntitiesAndDescendants := array{Target}
        Camera.CameraModifiers.AddModifier(Follow)
        Camera.CameraModifiers.AddModifier(Arm)
        Camera.CameraModifiers.AddModifier(Push)

    GetDirector(Agent:agent)<transacts><decides>:camera_director_component =
        first:
            Director : Agent.FindDescendantComponents(camera_director_component)
```

`AddEntities`の後の`Sleep(0.0)`は、`entity`がシーンに入るのを待つためのものです。v43.00では、シーンに入る前に積んだモディファイアは効かず、視点が対象の足元に残りました。一度待ってから、モディファイア、`AddCamera[]`の順に進めると効きます。

`BoomOffset`は根元から見たカメラの位置です。回転は根元で起きるので、後ろへ引くなら`Forward`に負の値を入れます。

### 動きを和らげる
対象が急に動いたときの付いていき方は、`BoomLengthInterpolationSettings`で決めます。何も指定しなければ[臨界減衰](../fort_critical_damper_camera_value_interpolation_settings/README.md)の5です。v44.00で対象を500 cm先へ飛ばすと、次のように追いつきました。

| 補間 | 500 cm先へ飛んだときの追いつき方 |
| --- | --- |
| [pop](../fort_pop_value_camera_value_interpolation_settings/README.md) | 途中を通らず、一度で移る |
| [critical damper](../fort_critical_damper_camera_value_interpolation_settings/README.md) （10） | 約1秒で追いつく |
| critical damper（3） | 2秒近くかけて、最後ほどゆっくり近づく |
| [acceleration / deceleration](../fort_acceleration_deceleration_camera_value_interpolation_settings/README.md)（500 / 500 / 400） | 加速してから減速し、2秒ほどで着く |
| [IIR](../fort_infinite_impulse_response_camera_value_interpolation_settings/README.md) | 2秒後でも80 cmほど手前 |
| [double IIR](../fort_double_infinite_impulse_response_camera_value_interpolation_settings/README.md) | 2秒で20 cmほどしか進まない |

遅れすぎて対象が画面から出るのを防ぐには、`MaxForwardInterpolationFactor`と`MaxBackwardInterpolationFactor`で遅れの上限を決めます。腕の長さに対する倍率で、300 cmの腕に`0.5`を入れると、遅れは150 cmまでに収まりました（v44.00）。負の値なら上限はありません。

## 動きと注意点
- `IsRotationAdditive`が`false`なら、腕の向きはプレイヤーの視点の向きだけで決まります。`true`にすると、ここまでに積んだモディファイアの向きに足されます。対象の向きに合わせて回したうえで、見回せるようにしたいときに使います。
- `AutoRotateSettings`は、操作していないときに視点を自動で戻す設定です（[fort_auto_rotate_camera_modifier_settings](../fort_auto_rotate_camera_modifier_settings/README.md)）。v44.00では、有効にして4秒走らせても視点は回りませんでした。自動で戻ることを前提にした遊びは、手元で動きを見てから決めてください。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that can rotate the camera in yaw and pitch based on player input.
fort_boom_arm_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # The offset of the boom. Rotation occurs at the base (i.e. before the offset).
    var BoomOffset<native><public>:(/Verse.org/SpatialMath:)vector3 = external {}

    @editable
    # The maximum amount of forward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then there is no limit.
    var MaxForwardInterpolationFactor<native><public>:float = external {}

    @editable
    # The maximum amount of backward movement the interpolator can introduce, expressed as a factor of the default boom length. If the value is less than 0.0 then there is no limit.
    var MaxBackwardInterpolationFactor<native><public>:float = external {}

    @editable
    # If true, the boom arm's rotation will add to the existing rotation instead of being absolute.
    IsRotationAdditive<native><public>:logic = external {}

    @editable
    # Auto rotation settings
    AutoRotateSettings<native><public>:fort_auto_rotate_camera_modifier_settings = external {}

    @editable
    # Interpolation settings to use for changing the boom length based on its pivot's movements.
    BoomLengthInterpolationSettings<native><public>:fort_camera_value_interpolation_settings = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `BoomOffset` `@editable` | `vector3` | 根元から見たカメラの位置（cm）。 |
| `BoomLengthInterpolationSettings` `@editable` | `fort_camera_value_interpolation_settings` | 対象が動いたときの追いつき方。 |
| `MaxForwardInterpolationFactor` `@editable` | `float` | 前方向のずれの上限（腕の長さの倍率）。負なら上限なし。 |
| `MaxBackwardInterpolationFactor` `@editable` | `float` | 後ろ方向のずれの上限（腕の長さの倍率）。負なら上限なし。 |
| `IsRotationAdditive` `@editable` | `logic` | ここまでの向きに足すか、プレイヤーの視点の向きで置き換えるか。 |
| `AutoRotateSettings` `@editable` | `fort_auto_rotate_camera_modifier_settings` | 視点を自動で戻す設定。 |

## 関連
- [camera_modifier](../../Verse/camera_modifier/README.md)
- [Scene Graphのカメラ](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)
- [追従カメラ（learn.gorosuke.net）](https://learn.gorosuke.net/input-camera/camera/follow-camera/)
