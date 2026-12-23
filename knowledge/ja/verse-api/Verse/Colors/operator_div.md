# Colors.operator'/'

> 要約: （color / 数）各成分を割る。0 で割ると失敗。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
# Makes an ACES 2065-1 `color` from each component of `c` divided by `factor`.
(/Verse.org/Colors:)operator'/'<native><public>(c:color, factor:float)<decides><converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` divided by `factor`.
(/Verse.org/Colors:)operator'/'<native><public>(c:color, factor:int)<decides><converges>:color
```

- オーバーロード: 2 個

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<converges>`: 必ず終わる純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `白 / 2.0、/ 0.0、/ 0` → `half=(0.500009) zero=fail intZero=fail`

## 例
```verse
using { /Verse.org/Colors }

# 2 色の平均（`/` は失敗しうるので失敗コンテキストで受ける）
Average(A:color, B:color)<computes>:color =
    if (R := (A + B) / 2.0) then R else color{}
```
