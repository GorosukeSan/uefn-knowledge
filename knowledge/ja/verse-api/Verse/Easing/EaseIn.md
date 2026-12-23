# Easing.EaseIn

> 要約: ゆっくり始まるイージング。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse/Easing`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 4100}
@experimental
# Ease-in interpolation function. `EaseIn` animations start slow, then speed up towards the end.
EaseIn<native_callable><public>(Value:float)<reads>:float = external {}
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `@available {MinUploadedAtFNVersion := 4100}`（v41.00 以降にアップロードしたプロジェクトで使える）
- `@experimental`: 実験的機能。公開する島では使えない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `EaseIn(0.25), (0.5)` → `0.093465 0.315357`

## 注意点
- `EaseIn` は、1.5 を入れると 0 になる（UEFN 実機）。

## 例
```verse
Slide(T:float)<reads>:float = EaseIn(Max(0.0, Min(1.0, T)))
```
