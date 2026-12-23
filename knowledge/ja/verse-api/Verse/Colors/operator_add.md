# Colors.operator'+'

> 要約: color 同士の成分ごとの足し算・引き算。1 を超えても 0 未満でも丸めない（白 + 赤 = (1.44, 1.09, 1.02)、黒 - 赤 = (-0.44, -0.09, -0.02)）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
# Makes an ACES 2065-1 `color` from the component-wise sum of `c0` and `c1`.
(/Verse.org/Colors:)operator'+'<native><public>(c0:color, c1:color)<converges>:color
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `白 + 赤、黒 - 赤` → `add=(1.439656,1.089625,1.017437) sub=(-0.439638,-0.089699,-0.017510)`

## 例
```verse
using { /Verse.org/Colors }

# 2 色の平均（`/` は失敗するので `* 0.5` を使う）
Mix(A:color, B:color)<computes>:color = (A + B) * 0.5
```
