# Colors.operator'*'

> 要約: （color * color / 数）成分ごとの掛け算。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Colors`

## 宣言
```verse
# Makes an ACES 2065-1 `color` from the component-wise product of `c0` and `c1`.
(/Verse.org/Colors:)operator'*'<native><public>(c0:color, c1:color)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(c:color, factor:float)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(c:color, factor:int)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(factor:float, c:color)<converges>:color

# Makes an ACES 2065-1 `color` from each component of `c` scaled by `factor`.
(/Verse.org/Colors:)operator'*'<native><public>(factor:int, c:color)<converges>:color
```

- オーバーロード: 5 個

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `白 * 0.5、白 * 赤` → `x0.5=(0.500009,0.499963,0.499963) xRed=(0.439646,0.089692,0.017509)`

## 例
```verse
using { /Verse.org/Colors }

# 光量を半分にする（線形の演算）
Dim(C:color)<computes>:color = C * 0.5
```
