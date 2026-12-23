# Verse.Concatenate

> 要約: 配列の配列を 1 本につなげる（1 段だけ平らにする）。要素の順序は保たれる。空の配列は何も足さない。`[][]t` から `[]t` を作り、失敗しない。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Makes a flattened `array` by concatenating the elements of `Arrays`.
Concatenate<public>(Arrays:[][]t where t:type)<computes>:[]t = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 実機での挙動
- v44.00: `Concatenate({{1},{},{2,3}})` → `[1,2,3]`
- v44.00: `Join・Concatenate を + でつないだものと比べる。ToDiagnostic と文字列への埋め込み` → `join=1 joinLen=5 concat=1 one=1 empty=0`

## 例
```verse
# 配列の各要素から複数の値を作って平らにする
Doubled(A:[]int)<computes>:[]int = Concatenate(for (X : A) { array{X, X * 10} })
```
