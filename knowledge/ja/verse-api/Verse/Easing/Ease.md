# Easing.Ease

> 要約: 標準のイージング（ゆっくり始まりゆっくり終わる、CSS の ease 相当）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse/Easing`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Ease interpolation function. `Ease` animations start slowly, speed up, then end slowly. The speed of the animation is slightly slower at the end than the start.
Ease<native_callable><public>(Value:float)<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Ease(0.25), (0.5), (1.0)` → `0.408511 0.802403 1.000000`

## 例
```verse
Blend(A:float, B:float, T:float)<reads>:float = A + (B - A) * Ease(Max(0.0, Min(1.0, T)))
```
