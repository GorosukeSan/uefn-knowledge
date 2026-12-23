# Random.Shuffle

> 要約: 配列の並びをランダムに入れ替えた新しい配列を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Random`

## 宣言
```verse
# Makes an `array` with the same elements as `Input` shuffled in a random order.
Shuffle<public>(Input:[]t where t:type)<transacts>:[]t = external {}
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `array{1..5} を Shuffle（長さ・合計が変わらないか）` → `len=5 sum=15 original=5`

## 例
```verse
using { /Verse.org/Random }
Mix(Items:[]string)<transacts>:[]string = Shuffle(Items)
```
