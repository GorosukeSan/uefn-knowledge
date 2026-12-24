# fort_critical_damper_camera_value_interpolation_settings

> 要約: 始めは速く追いかけ、目標に近づくとゆるやかになる補間設定です。行きすぎて揺れ戻ることのない、臨界減衰という動きです。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/SceneGraphCameras`

## 使いどころ
追従カメラの遅れを自然に見せたいときの第一候補です。`DampingFactor`一つで、きびきびした動きからゆったりした動きまで調整できます。

## 使い方
```verse
# 素早く追いつかせる
BoomLengthInterpolationSettings := fort_critical_damper_camera_value_interpolation_settings{DampingFactor := 10.0}
```

`DampingFactor`は、大きいほど早く追いつきます。v44.00でブームアームの対象を500 cm先へ動かすと、`10.0`では約1秒、`3.0`では2秒近くかかりました。

## 動きと注意点
- 書かなければ`1.0`で、かなりゆっくりです。ブームアームに最初から入っている設定は`5.0`です（v44.00）。
- 負の値を入れてもエラーにならず、そのまま入ります（v44.00）。`@editable`の値を渡す場合は、0より大きい値に制限しておきます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4300}
# A value interpolator that uses a spring-mass system to converge towards the target value.
fort_critical_damper_camera_value_interpolation_settings<native><public> := class<concrete>(fort_camera_value_interpolation_settings):
    # The damping factor of the spring-mass system.
    DampingFactor<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}`（v43.00 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DampingFactor` | `float` | 追いつく速さ。大きいほど速い。 |

## 関連
- [6種類の比較の表](../fort_boom_arm_camera_modifier/README.md)
