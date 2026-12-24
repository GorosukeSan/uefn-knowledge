# Verse.Round

> 要約: `float`をいちばん近い`int`に丸めます。ちょうど半分のときは、偶数の方になります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
割合をパーセントで表示するような、計算した値を整数で見せたいときに使います。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# 達成率。全体が 0 なら 0%
FormatPercent(Done:int, Total:int)<transacts>:string =
    if (Percent := Round[Done * 100.0 / (Total * 1.0)]):
        "{Percent}%"
    else:
        "0%"
```

計算の途中で`2.9999999999999996`のような誤差が出ても、`3`になります。[Floor](Floor.md)や[Int](Int.md)だと`2`になってしまうので、整数になるはずの値を戻すときも`Round`です。

## 動きと注意点
- 一般的な四捨五入とは少し違います。`0.5`は`0`、`1.5`は`2`、`2.5`は`2`です。`.5`を必ず上げたいなら`Floor[X + 0.5]`と書きます。
- `NaN`と`Inf`では失敗します。
- `int`に入りきらない大きな値（およそ±9.2×10の18乗の外）では、失敗ではなく実行時エラーになり、Verseの処理が止まります。`if`の中でも防げないので、そこまで大きくなる可能性がある値は、先に範囲を調べます。

## 宣言
```verse
# Returns `Val` rounded to the nearest `int`. When the fractional part of `Val` is `0.5`, rounds to the nearest *even* `int` (per the IEEE-754 default rounding mode).
# Fails if `not IsFinite(Val)`.
Round<native><public>(Val:float)<decides><reads><predicts>:int
```

## 関連
- [Floor](Floor.md)
- [Int](Int.md)
