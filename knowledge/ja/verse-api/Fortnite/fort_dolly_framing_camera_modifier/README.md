# fort_dolly_framing_camera_modifier

> 要約: カメラの向きはそのままで、横や縦に動いて相手を画面に収め続けるモディファイアです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
横スクロールや、レールに乗せたカメラのような写し方に使います。カメラの場所を変えたくないなら、[fort_panning_framing_camera_modifier](../fort_panning_framing_camera_modifier/README.md)です。

## 使い方
横スクロールなら、道の横にカメラを置いて、横だけ動けるようにします。ジャンプしても画面の高さが変わらないので、足場との位置が分かりやすくなります。

```verse
# Targetはキャラクターのentity
fort_dolly_framing_camera_modifier:
    TargetEntities := map{Target => 1.0}
    CanMoveVertically := false
```

横と縦は、カメラから見た向きです。前後には動かないので、相手が奥へ行くとそのぶん小さく写ります。画面のどこに収めるかは、[共通の設定](../fort_base_framing_camera_modifier/README.md)で決めます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that frames a target by moving along a sideways rail (left/right relative to the camera transform) and optionally also up and down.
fort_dolly_framing_camera_modifier<native><public> := class<concrete>(fort_base_framing_camera_modifier):
    @editable
    # Whether the dolly can move horizontally.
    CanMoveHorizontally<native><public>:logic = external {}

    @editable
    # Whether the dolly can move vertically.
    CanMoveVertically<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CanMoveHorizontally` `@editable` | `logic` | 横に動くか。 |
| `CanMoveVertically` `@editable` | `logic` | 縦に動くか。 |

## 関連
- [fort_base_framing_camera_modifier](../fort_base_framing_camera_modifier/README.md)
- [camera_modifier](../../Verse/camera_modifier/README.md)
