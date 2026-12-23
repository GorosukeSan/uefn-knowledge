# Random.GetRandomInt

> 要約: Low 以上 High 以下の整数の乱数（両端を含む）。Low > High の扱いも確認。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Random`

## 宣言
```verse
# Returns a uniformly distributed, cryptographically-secure random `int` between `Low` and `High`, inclusive. (`Low` and `High` can be out of order.)
GetRandomInt<native><public>(Low:int, High:int)<transacts>:int
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `GetRandomInt(0, 3) を 2000 回 → 最小・最大、GetRandomInt(5, 1)` → `min=0 max=3 reversed=3`

## 例
```verse
using { /Verse.org/Random }
Dice()<transacts>:int = GetRandomInt(1, 6)
```
