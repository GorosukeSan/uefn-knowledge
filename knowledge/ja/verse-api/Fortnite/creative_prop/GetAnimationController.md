# creative_prop.GetAnimationController

> 要約: `Prop` をアニメーションさせる `animation_controller` を返す。アニメーションできるのは一部の `creative_prop` のみで、建物の壁・宝箱・ロットラマなどは対象外。取得できなければ失敗する（`<decides>`）。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`

## 宣言
```verse
# Returns an `animation_controller` used to animate `Prop`. Only a subset of `creative_prop` types can be animated, though this may change in the future. A few examples of props that cannot be animated yet are:
# * Walls attached to buildings
# * Treasure chests
# * Loot llamas
(Prop:creative_prop).GetAnimationController<public>()<transacts><decides>:animation_controller = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 拡張関数: `creative_prop` の値に対して `X.GetAnimationController(...)` と呼ぶ

## 注意点
- アニメーション不可のプロップがある（建物の壁、宝箱、ロットラマなど）
