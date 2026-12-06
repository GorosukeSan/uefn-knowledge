# Verse.Err

> 要約: `Message` のエラーを出して Verse ランタイムを停止する。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Halts the Verse runtime with error `Message`.
Err<native><public>(Message:string)<computes>:false
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
