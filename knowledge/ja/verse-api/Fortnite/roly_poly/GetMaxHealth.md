# roly_poly.GetMaxHealth

> 要約: ローリーポリーの最大体力を返す。値は 1.0 から 9999.0 の間になる。
> 対象: UEFN v44.00 ／ 確かさ: digest の宣言 ／ モジュール: `/Fortnite.com/Devices`
> 実機では確かめていない（根拠は digest の宣言と説明）。

## 宣言
```verse
# Returns the maximum health of the Roly Poly. This value will be between 1.0 and 9999.0.
GetMaxHealth<override>()<transacts>:float = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
