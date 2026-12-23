# Easing.EaseInOut

> 要約: ゆっくり始まりゆっくり終わるイージング。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse/Easing`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Ease-in-out interpolation function. `EaseInOut` animations are similar to `Ease` but the start and end animation speed is symmetric.
EaseInOut<native_callable><public>(Value:float)<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `EaseInOut(0.25), (0.5)` → `0.129162 0.500000`

## 仕様
- `CubicBezier(0.42, 0.0, 0.58, 1.0)` の結果との差は 0（UEFN 実機）。

## 例
```verse
Smooth(A:float, B:float, T:float)<reads>:float = A + (B - A) * EaseInOut(Max(0.0, Min(1.0, T)))
```
