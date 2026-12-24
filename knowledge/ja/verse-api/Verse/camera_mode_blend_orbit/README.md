# camera_mode_blend_orbit

> 要約: カメラの中心となる点の周りを、回り込むように切り替えるブレンドです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
キャラクターの後ろから正面へ回るときのように、同じ相手を別の角度から見せる切り替えに使います。

## 使い方
回り込む速さの付け方は、`DrivingBlend`に別のブレンドを入れて決めます。

```verse
# ゆっくり動き出して、ゆっくり止まる回り込み
Orbit := camera_mode_blend_orbit{DrivingBlend := camera_mode_blend_smoothstep{}}
camera_transition{Blend := Orbit, Duration := 1.2}
```

`DrivingBlend`を書かなければ、`camera_mode_blend_linear`です（v44.00）。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Camera mode blend that attempts to orbit around the camera's pivot point.
camera_mode_blend_orbit<native><public> := class<concrete>(camera_mode_blend):
    # The underlying blend used by the orbit blend. This controls how the interpolation is performed during the orbit blend.
    DrivingBlend<native><public>:camera_mode_blend = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `DrivingBlend` | `camera_mode_blend` | 回り込みの進み方を決めるブレンド。 |

## 関連
- [camera_transition](../camera_transition/README.md)
