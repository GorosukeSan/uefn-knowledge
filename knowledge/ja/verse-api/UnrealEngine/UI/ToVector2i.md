# UI.ToVector2i

> 要約: vector2 の成分を int に切り捨てた vector2i（0 方向へ）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Temporary/UI`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by component-wise truncation of `V` to `ints`s.
(/UnrealEngine.com/Temporary/UI:)ToVector2i<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `@available {MinUploadedAtFNVersion := 4400}`（v44.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(2.7,-2.7) / (0.4,-0.9)` → `pos=(X=2,Y=-2) small=(X=0,Y=0)`
- 片側だけ確認（v44.00 実機）: `ToVector2i[(NaN, 0)]（止まるかもしれないので run の最後）` → `nan=fail` — (1e30, 0) を渡したときは失敗にならず ErrRuntime_IntegerBoundsExceeded でセッションが止まった

## 注意点
- v44.00: int に収まらない値（1e30）を渡すと、`<decides>` の失敗ではなく `ErrRuntime_IntegerBoundsExceeded` でセッションが止まった。範囲を確かめてから呼ぶ。

## 例
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

Snap(V:vector2)<reads>:?vector2i =
    # NaN や範囲外の値では失敗する
    if (Cell := ToVector2i[V]):
        option{Cell}
    else:
        false
```
