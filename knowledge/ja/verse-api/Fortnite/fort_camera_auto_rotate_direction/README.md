# fort_camera_auto_rotate_direction

> 要約: カメラの自動回転の向きを表す列挙型。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Fortnite.com/SceneGraphCameras`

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
- 片側だけ確認（v44.00 実機）: `fort_camera_auto_rotate_direction の 4 値を case で名前にする・= で比べる` → `facing=Facing movement=Movement both=MovementOrFacing global=GlobalForward eq=f`
- 確認済み（v44.00 実機、GetGlobalViewTransform と画面）: 4 種類とも、走るキャラクターに対して boom arm の視点は回らなかった（入力は ApplyInput）。
