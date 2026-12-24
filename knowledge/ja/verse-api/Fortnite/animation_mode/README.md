# animation_mode

> 要約: 小道具の動きを、1回で終わらせるか、往復させるか、繰り返すかの指定です。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Devices/CreativeAnimation`

## 使い方
[animation_controller](../animation_controller/README.md)の`SetAnimation`に`?Mode`で渡します。次の例は、床を2点の間で往復させます。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/SpatialMath }

Shuttle(Platform:creative_prop, Travel:vector3, Seconds:float):void =
    Go := keyframe_delta:
        DeltaTransform := transform{Translation := Travel}
        Time := Seconds
        Interpolation := InterpolationTypes.EaseInOut
    if (Controller := Platform.GetAnimationController[]):
        Controller.SetAnimation(array{Go}, ?Mode := animation_mode.PingPong)
        Controller.Play()
```

行きの動きだけを書けば、帰りは逆向きに再生されます。

## 動きと注意点
`Loop`は、最後の位置と最初の位置が同じになる動きにしか使えません。移動と回転を全部足して0になるように、戻る動きも配列に入れます。回り続ける物なら、120度ずつの3つに分けて1周させます。

## 宣言
```verse
# Animation play modes.
animation_mode<native><public> := enum:
    # Stop after playing the animation once.
    OneShot
    # Reverse direction after reaching the final `keyframe_delta`, then play the animation in reverse.
    PingPong
    # Play the animation in a loop. This requires the animation ends exactly where it began.
    Loop
```

## 値
| 値 | 意味 |
| --- | --- |
| `OneShot` | 1回動いて止まる |
| `PingPong` | 最後まで行ったら逆向きに戻る。これを繰り返す |
| `Loop` | 最初から繰り返す。最後の位置が最初と同じでなければならない |

## 関連
- [animation_controller](../animation_controller/README.md)
- [keyframe_delta](../keyframe_delta/README.md)
