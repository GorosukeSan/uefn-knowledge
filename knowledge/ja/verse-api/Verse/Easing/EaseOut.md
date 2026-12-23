# Easing.EaseOut

> 要約: ゆっくり終わるイージング。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse/Easing`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Ease-out interpolation function. `EaseOut` animations start fast, then slow down towards the end.
EaseOut<native_callable><public>(Value:float)<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `EaseOut(0.25), (0.5)` → `0.378138 0.684643`

## 例
```verse
Decelerate(T:float)<reads>:float = EaseOut(Max(0.0, Min(1.0, T)))
```
