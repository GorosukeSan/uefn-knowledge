# creative_prop.GetAnimationController

> 要約: `Prop` をアニメーションさせる `animation_controller` を返す。アニメーションできるのは一部の `creative_prop` のみで、建物の壁・宝箱・ロットラマなどは対象外。取得できなければ失敗する（`<decides>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Fortnite.com/Devices`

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

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `置いた木箱の prop の GetAnimationController[]` → `ok`
<!-- CHK:BEGIN -->

## 注意点
- アニメーション不可のプロップがある（建物の壁、宝箱、ロットラマなど）

## 例
```verse
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Devices/CreativeAnimation }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getanimationcontroller_example := class(creative_device):
    @editable
    Prop:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        if (Result := Prop.GetAnimationController[]):
            Print("GetAnimationController で値が取れた")
        else:
            Print("GetAnimationController が失敗した")
```
