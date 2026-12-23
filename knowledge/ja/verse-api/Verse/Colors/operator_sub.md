# Colors.operator'-'

> 要約: color 同士を成分ごとに引く（ACES の線形値のまま）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
# Makes an ACES 2065-1 `color` from the component-wise difference of `c0` and `c1`.
(/Verse.org/Colors:)operator'-'<native><public>(c0:color, c1:color)<converges>:color
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `(1,0.5,0.25) - (0.25,0.5,1)` → `(R=0.750000,G=0.000000,B=-0.750000)`
- 片側だけ確認（v44.00 実機）: `NamedColors.Black - NamedColors.White（負になるか）` → `black-white=(R=-1.000018,G=-0.999926,B=-0.999927)`

## 例
```verse
using { /Verse.org/Colors }

# 2 色の差（成分ごと）
Diff(A:color, B:color)<computes>:color = A - B
```
