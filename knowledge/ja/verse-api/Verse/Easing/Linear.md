# Easing.Linear

> 要約: 線形のイージング（入力をそのまま返す）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse/Easing`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Linear interpolation function. `Linear` animations move at a constant speed.
Linear<native_callable><public>(Value:float)<reads><predicts>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Linear(0.25), (1.5), (-0.5)` → `0.250000 1.500000 -0.500000`

## 例
```verse
Blend(A:float, B:float, T:float)<reads>:float = A + (B - A) * Linear(T)
```
