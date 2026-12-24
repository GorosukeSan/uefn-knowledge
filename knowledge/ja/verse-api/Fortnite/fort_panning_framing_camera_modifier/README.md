# fort_panning_framing_camera_modifier

> 要約: カメラの場所はそのままで、首を振って相手を画面に収め続けるモディファイアです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
観客席からの中継や、相手を追う防犯カメラのような写し方に使います。向きを変えずに横から追いたいなら、[fort_dolly_framing_camera_modifier](../fort_dolly_framing_camera_modifier/README.md)です。

## 使い方
```verse
# Targetはキャラクターのentity。左右だけ首を振る
fort_panning_framing_camera_modifier:
    TargetEntities := map{Target => 1.0}
    CanPitch := false
```

レベルに置いたカメラに、これを一つ積むだけで動きます。相手がジャンプするたびに画面が上下するのが気になるなら、上のように`CanPitch`を`false`にします。画面のどこに収めるか、どのくらい機敏に追うかは、[共通の設定](../fort_base_framing_camera_modifier/README.md)で決めます。

## 動きと注意点
- v44.00で、横へ走るキャラクターを追わせると、カメラは同じ場所のまま91度まで回って写し続けました。近くを通る相手ほど大きく首を振ることになるので、道から離して置くと見やすくなります。
- 相手を瞬間移動させると、すぐには向かず、デフォルトのままで1秒足らずかけて追いつきました（v44.00）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that frames a target by rotating in place.
fort_panning_framing_camera_modifier<native><public> := class<concrete>(fort_base_framing_camera_modifier):
    @editable
    # Whether the camera can rotate laterally (yaw).
    CanYaw<native><public>:logic = external {}

    @editable
    # Whether the camera can rotate vertically (pitch).
    CanPitch<native><public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `CanYaw` `@editable` | `logic` | 左右に首を振るか。 |
| `CanPitch` `@editable` | `logic` | 上下に首を振るか。 |

## 関連
- [fort_base_framing_camera_modifier](../fort_base_framing_camera_modifier/README.md)
- [camera_modifier](../../Verse/camera_modifier/README.md)
