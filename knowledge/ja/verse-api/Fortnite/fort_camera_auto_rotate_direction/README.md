# fort_camera_auto_rotate_direction

> 要約: カメラの自動回転の向きを表す列挙型。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
fort_camera_auto_rotate_direction<native><public> := enum<open>:
    Facing
    Movement
    MovementOrFacing
    GlobalForward
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- v44.00: `fort_camera_auto_rotate_direction の 4 値を case で名前にする・= で比べる` → `facing=Facing movement=Movement both=MovementOrFacing global=GlobalForward eq=f`
- v44.00: 4 種類とも、走るキャラクターに対して boom arm の視点は回らなかった（入力は ApplyInput）。
