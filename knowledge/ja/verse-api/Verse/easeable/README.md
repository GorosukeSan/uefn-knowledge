# easeable

> 要約: 再生中のアニメーションを、急に切らずになめらかに終わらせるためのインターフェースです。`PlaySkeletalAnimation[]`の結果の`Easeable`から使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使い方
途中で終わらせたいときに`EaseOut()`を呼ぶだけです。何も渡さなければ再生したときに決めた長さで、[easing_window](../easing_window/README.md)を渡せば、その長さで終わります。

次の例は、立ち上がるときはゆっくり、攻撃を受けたときはすぐに、座るアニメーションを終わらせます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

SitUntilDone(Actor:entity, Sit:skeletal_animation, StoodUp:event(), Hit:event())<suspends>:void =
    # 立ち上がるときは、ここで決めた 0.8 秒をかけて終わる
    Slow := easing_window{Duration := 0.8}
    if (Playing := Actor.PlaySkeletalAnimation[Sit, ?EaseOutWindow := Slow]):
        race:
            block:
                StoodUp.Await()
                Playing.Easeable.EaseOut()
            block:
                Hit.Await()
                Playing.Easeable.EaseOut(easing_window{Duration := 0.1})
```

## 動きと注意点
終わりかけのときや、もう終わったあとに呼んでも何も起きません。再生中かどうかを調べずに呼べます。

`@experimental`なので、公開する島では使えません。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Interface used to trigger easing behaviors
easeable<public> := interface<epic_internal>(cancelable):
    # Trigger an ease-out.
    # Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
    (/Verse.org/SceneGraph/easeable:)EaseOut<public>()<transacts>:void

    # Trigger an ease-out. If an easing_window is provided here, then it will override any previously provided window.
    # Triggering an ease-out again when already easing-out, or when fully eased-out has no effect
    (/Verse.org/SceneGraph/easeable:)EaseOut<public>(EaseOutWindow:easing_window)<transacts>:void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `EaseOut` | なめらかに終わらせる。`easing_window`を渡すと、再生時の設定より優先される |

## 関連
- [play_skeletal_animation_result](../play_skeletal_animation_result/README.md)
- [skeletal_animation](../skeletal_animation/README.md)
