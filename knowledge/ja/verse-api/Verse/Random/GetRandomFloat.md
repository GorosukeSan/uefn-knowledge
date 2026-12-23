# Random.GetRandomFloat

> 要約: Low 以上 High 以下の float の乱数。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Random`

## 宣言
```verse
# Returns a uniformly distributed, cryptographically-secure random `float` between `Low` and `High`, inclusive. (`Low` and `High` can be out of order.)
GetRandomFloat<native><public>(Low:float, High:float)<transacts>:float
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetRandomFloat(0.0, 1.0) を 2000 回 → 最小・最大、GetRandomFloat(1.0, 0.0)` → `min=0.000606 max=0.999903 reversed=0.137839`

## 例
```verse
using { /Verse.org/Random }
Jitter(Amount:float)<transacts>:float = GetRandomFloat(-Amount, Amount)
```
