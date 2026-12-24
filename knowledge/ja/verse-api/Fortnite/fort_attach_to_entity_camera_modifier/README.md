# fort_attach_to_entity_camera_modifier

> 要約: カメラを、人や物の`entity`に付いていかせるモディファイアです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
追従カメラの一つ目に積みます。これだけだと対象と同じ場所から写るので、後ろへ引くには[fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md)か[fort_offset_camera_modifier](../fort_offset_camera_modifier/README.md)を続けて積みます。

## 使い方
位置と向きのどちらに付いていくかを、別々に選べます。

| `ShouldFollowTranslation` | `ShouldFollowOrientation` | 写り方 |
| --- | --- | --- |
| `true` | `false` | 場所だけ付いていく。三人称のように、向きをプレイヤーに任せるとき |
| `true` | `true` | 向きも一緒に変わる。乗り物や、頭に付けたカメラのような写り方 |
| `false` | `true` | その場から、対象と同じ方向を写す |

```verse
# Characterはfort_character。カメラのentityをシーンに入れてから積む
if (Target := Character.GetEntity[]):
    Follow := fort_attach_to_entity_camera_modifier:
        TargetEntity := Target
        ShouldFollowTranslation := true
        ShouldFollowOrientation := false
    Camera.CameraModifiers.AddModifier(Follow)
```

三人称カメラとして組み立てた例は、[fort_boom_arm_camera_modifier](../fort_boom_arm_camera_modifier/README.md)にあります。

## 動きと注意点
- 対象が一瞬で遠くへ動くと、カメラもすぐに付いていきます（v44.00）。なめらかに追わせたいなら、続けて積むboom armの補間で和らげます。
- キャラクターの`entity`は足元が基準です。足元が床にめり込むと一人称のように見えることがあるので、腰の高さに子の`entity`を作って対象にすると安定します（[Scene Graphのカメラ](../../../uefn/03_UI_Presentation/SceneGraphCamera.md)の6）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that attaches the camera to a target entity.
fort_attach_to_entity_camera_modifier<native><public> := class<concrete>(camera_modifier):
    @editable
    # Entity to attach to.
    var TargetEntity<native><public>:entity = external {}

    @editable
    # Modify the render location to attach to the target's location?
    var ShouldFollowTranslation<native><public>:logic = external {}

    @editable
    # Modify the render rotation to attach to the target's rotation?
    var ShouldFollowOrientation<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `TargetEntity` `@editable` | `entity` | 付いていく相手。 |
| `ShouldFollowTranslation` `@editable` | `logic` | 位置に付いていくか。 |
| `ShouldFollowOrientation` `@editable` | `logic` | 向きに付いていくか。 |

## 関連
- [camera_modifier](../../Verse/camera_modifier/README.md)
- [追従カメラ（learn.gorosuke.net）](https://learn.gorosuke.net/input-camera/camera/follow-camera/)
