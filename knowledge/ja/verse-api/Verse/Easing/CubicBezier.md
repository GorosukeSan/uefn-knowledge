# Easing.CubicBezier

> 要約: 3 次ベジェのイージング関数を作る（CSS の cubic-bezier と同じ 4 つの値）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse/Easing`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Make a cubic bezier interpolation function.
CubicBezier<native><public>(X1:float, Y1:float, X2:float, Y2:float)<converges>:type {_(:float)<reads>:float}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- `<converges>`: 必ず終わる純粋な計算
- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `CubicBezier(0,0,1,1) と (0.25,0.1,0.25,1.0) を 0.25 で評価（Ease と比較）` → `linearLike(0.25)=0.250000 easeLike(0.25)=0.408511 vsEase=0.408511`

## 例
```verse
Curve()<computes>:type{_(:float)<reads>:float} = CubicBezier(0.5, -3.0, 0.5, 4.0)
Sample(F:type{_(:float)<reads>:float}, T:float)<reads>:float = F(Max(0.0, Min(1.0, T)))
```
