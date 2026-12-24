# play_skeletal_animation_result

> 要約: `PlaySkeletalAnimation[]`の戻り値です。始めたアニメーションを、あとで止めるために取っておきます。実験的機能なので、公開する島では使えません。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 使いどころ
座っている間だけ流す、話しかけられたらやめる、のように、終わりをこちらで決めたいアニメーションで使います。最後まで流すだけなら、受け取らなくて構いません。

## 使い方
（型チェック済み・v44.10）
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Interruptedが届いたら、なめらかに元の姿勢へ戻す
PlayUntil<public>(Actor:entity, Idle:skeletal_animation, Interrupted:event())<suspends>:void =
    if (Playing := Actor.PlaySkeletalAnimation[Idle]):
        Interrupted.Await()
        Playing.Easeable.EaseOut()
```

## 動きと注意点
- `EaseOut()`は、止まりかけのときや、もう止まったあとに呼んでも害はありません（digest）。終わったかどうかを調べずに呼べます。
- ブレンドにかける時間は、再生するときの`EaseOutWindow`で決めるか、`EaseOut`に[easing_window](../easing_window/README.md)を渡して決めます。

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
play_skeletal_animation_result<public> := struct<epic_internal>:
    # The skeletal_animation that was played
    Animation:skeletal_animation

    # An easeable interface used to control blending
    Easeable:easeable
```

- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## フィールド
| フィールド | 型 | 説明 |
| --- | --- | --- |
| `Animation` | `skeletal_animation` | 再生したアニメーション。 |
| `Easeable` | `easeable` | 再生を終わらせるときに使うインターフェイス。 |

## 関連
- [skeletal_animation](../skeletal_animation/README.md)
