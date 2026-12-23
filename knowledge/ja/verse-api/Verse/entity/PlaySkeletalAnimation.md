# entity.PlaySkeletalAnimation

> 要約: `Entity` にスケルタルアニメーション `Animation` を再生させる。イーズイン／イーズアウトの `easing_window` を任意で指定できる。失敗することがある（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Play a skeletal_animation on an entity
(Entity:entity).PlaySkeletalAnimation<public>(Animation:skeletal_animation, ?EaseInWindow:easing_window = external {}, ?EaseOutWindow:easing_window = external {})<transacts><decides>:play_skeletal_animation_result = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない
- 拡張関数: `entity` の値に対して `X.PlaySkeletalAnimation(...)` と呼ぶ

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Navigation }
using { /Verse.org/SpatialMath }
using { /Verse.org/Simulation }

# 自前の線形イージング（float -> float で <reads> 以下の関数）
Linear(X:float)<reads>:float = X

# 再生して、イーズアウトの窓を渡す
Play(E:entity, Anim:skeletal_animation):void =
    Out := easing_window{Easing := Linear, Duration := 0.5, Offset := 0.0}
    if (Result := E.PlaySkeletalAnimation[Anim, ?EaseOutWindow := Out]):
        Result.Easeable.EaseOut()
```
