# fort_pop_value_camera_value_interpolation_settings

> 要約: 補間せずに、すぐ目標の値へ切り替える設定です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
遅れがあると困るカメラに使います。照準を合わせるゲームや、対象をテレポートさせた直後のように、カメラが後から追いかけてくる動きを見せたくない場面です。

## 使い方
```verse
BoomLengthInterpolationSettings := fort_pop_value_camera_value_interpolation_settings{}
```

## 動きと注意点
- v44.00でブームアームの対象を500 cm先へ動かすと、途中の位置を通らず、一度で移りました。
- `fort_collision_push_camera_modifier`の`PullInterpolationSettings`に入れると、壁に当たったカメラをすぐ手前へ寄せられます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A simple value interpolator that immediately "pops" to the target value.
fort_pop_value_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## 関連
- [6種類の比較の表](../fort_boom_arm_camera_modifier/README.md)
