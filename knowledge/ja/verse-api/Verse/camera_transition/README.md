# camera_transition

> 要約: カメラが切り替わるときの、ブレンドのしかたと秒数の組です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
[camera_component](../camera_component/README.md)の`GetEnterTransition`か`GetExitTransition`をオーバーライドして、戻り値として返します。自分で`AddCamera[]`へ渡すことはありません。

## 使い方
`Blend`には、次のどれかを入れます。

| `Blend` | 切り替わり方 |
| --- | --- |
| `camera_mode_blend_pop{}` | ブレンドせずに一瞬で切り替える |
| `camera_mode_blend_linear{}` | 同じ速さで動かす |
| `camera_mode_blend_smoothstep{}` | 動き始めと終わりをゆっくりにする |
| `camera_mode_blend_smootherstep{}` | smoothstepよりさらになめらかに始めて止まる |
| [camera_mode_blend_orbit](../camera_mode_blend_orbit/README.md) | 見ている中心の周りを回り込む |

```verse
# GetEnterTransitionの戻り値
camera_transition{Blend := camera_mode_blend_smoothstep{}, Duration := 0.8}
```

場面を区切りたいなら`pop`、同じ場所を別の角度から見せるなら`smoothstep`が使いやすい組み合わせです。

## 動きと注意点
- `camera_transition{}`のままなら、`linear`で0.2秒です（v44.00）。
- `Duration`は負の値でもそのまま入ります（v44.00）。`@editable`の秒数を渡すなら、0以上に制限しておきます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4110}
# Controls how a camera mode transitions to another.
camera_transition<native><public> := class<concrete>:
    @editable
    # Controls how the camera transition blends between the outgoing camera and incoming camera.
    Blend<native><public>:camera_mode_blend = external {}

    @editable
    # Sets the duration of the camera transition, in seconds.
    Duration<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4110}`（v41.10 以降にアップロードしたプロジェクトで使える）

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Blend` `@editable` | `camera_mode_blend` | 二つのカメラのブレンドのしかた。 |
| `Duration` `@editable` | `float` | 切り替えにかける秒数。 |

## 関連
- [camera_component](../camera_component/README.md)
