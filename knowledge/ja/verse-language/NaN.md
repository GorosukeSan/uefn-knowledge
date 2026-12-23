# NaN（数でない float）

> 要約: 計算結果が壊れたかを調べたいのに`X <> X`が効かない、というときのために、VerseのNaNの扱いを紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 確認済み

## NaNができる計算

`NaN`と`-NaN`はfloatの値です。`0.0 / 0.0`、`Inf - Inf`、`Inf * 0.0`、`Sqrt(-1.0)`のような計算も、失敗せずにNaNになります。

## 使用例
（型チェック済み・v44.00）
```verse
using { /Verse.org/Simulation }

# NaN を 0.0 に置き換える
OrZero(X:float)<computes>:float =
    if (X = NaN) then 0.0 else X

Run()<transacts>:void =
    Print("{OrZero(0.0 / 0.0)}")
```

NaNを0.0に置き換える関数です。VerseではNaNがすべて1つの値にまとめられていて、`NaN = NaN`が成功します。IEEEとは逆なので、判定は`X = NaN`と書けば大丈夫です。`<computes>`の関数でも書けます。

他の言語のように`X <> X`で見分けようとすると、常に失敗します。

## 比較と関数の結果
| 式 | 結果 |
|---|---|
| `NaN = NaN` / `NaN <> NaN` | 成功 / 失敗 |
| `0.0/0.0 = Inf - Inf` | 成功（作り方が違っても同じNaN） |
| `NaN <= NaN` / `NaN >= NaN` / `NaN < NaN` | 成功 / 成功 / 失敗 |
| `NaN > Inf` / `NaN < 1.0` / `Inf < NaN` | どれも失敗 |
| `"{NaN}"` / `"{-NaN}"` | どちらも`NaN` |
| `Max(NaN, 1.0)` / `Min(1.0, NaN)` / `Clamp(NaN, 0.0, 1.0)` / `Abs(NaN)` | どれも`NaN` |
| `Int[NaN]` / `Round[NaN]` / `NaN.IsFinite[]` | 失敗 |
| `array{NaN} = array{NaN}`、`option{NaN} = option{NaN}` | 成功 |
| `map{NaN => 1}[0.0/0.0]` | 見つかります |

## 気をつけたい所

Max、Min、ClampはNaNをそのまま通します。入力がNaNになる可能性がある場合は、先に除いてあげましょう。

`X.IsFinite[]`の失敗を、そのままNaNとみなすこともできません。±Infでも失敗するからです。

また、NaNを含むstructや配列どうしも`=`で等しくなります。比較しただけでは、計算が壊れたことに気づけません。

## 確認したこと
- 確認済み（v44.00）: 上の表の比較、表示、Maxなどの関数、変換の失敗、mapのキーが、UEFNのセッション（VerseVM）でも同じ結果だったこと。

## 関連
- [float](float.md) / [Inf](Inf.md) / [comparison](comparison.md)
