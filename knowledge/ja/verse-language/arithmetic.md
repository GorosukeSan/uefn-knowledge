# 四則演算と複合代入

> 要約: intとfloatを足したらエラーになった、int割るintの結果がintにならない、というときのために、四則演算と複合代入の型の決まりをまとめました。
> 対象: UEFN v44.10

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

score_math_device := class(creative_device):
    # int の秒数に float の倍率を掛けてから足す
    AddScaled(Base:float, Seconds:int, Rate:float)<computes>:float =
        Base + Seconds * Rate

    OnBegin<override>()<suspends>:void =
        Total := AddScaled(10.0, 3, 1.5)
        Print("total={Total}")
        # 整数の半分
        if (Half := Quotient[7, 2]):
            Print("half={Half}")
```

AddScaledは、floatのBaseに「秒数 × 倍率」を足す関数です。Verseの四則演算は同じ型どうしが基本ですが、`*`だけはintとfloatを混ぜられます。そのため、`Seconds * Rate`はfloatになって、そのままBaseに足せます。

下のHalfは整数の半分を出しています。intどうしの`/`は結果がintにならないので、`Quotient[]`を使っています。

## 型の組み合わせ
| 式 | 結果の型 / エラー |
|---|---|
| intの`+ - *` | int |
| `int / int` | rationalです。0で割ると失敗します（[rational](rational.md)） |
| floatの`+ - * /` | float（`float / float`も失敗しません） |
| `int * float`、`float * int` | float |
| `int + float`、`int - float`、`float / int`、`int / float` | V3509 |
| `1 + 2 * 1.5` | V3509（`2 * 1.5`がfloatになります） |
| `2 * 3 * 1.5` | 通ります（9.0） |
| `-X`、`+X`、`--3` | 通ります |
| `7 % 3`、`2 ^ 3`、`set X++` | V3100 |

intとfloatを足したい場合は、`I * 1.0`のように掛けてfloatにします。intをfloatにする関数は、v44.10時点ではありません。

優先順位は数学と同じで、単項の`-`、次に`* /`、次に`+ -`の順です。同じ順位なら左から計算します。`3 - -2`も`3--2`も5に、`-2 * 3 + 10 - 2 - 3`は-1になります。

## 複合代入
`+=`などは、`set`と一緒に書きます。`set`なしの`X += 1`はV3100です。

| 書いたもの | 結果 |
|---|---|
| `set X += 1`、`-=`、`*=`（int）、`+= -= *= /=`（float） | 通ります |
| `set X /= 2`（Xはint） | V3509 |
| `set F += 2`（Fはfloat）、`set I *= 2.0`（Iはint） | V3509 |
| `set S += "b"`、`set A += array{2}` | 通ります |

演算子そのものは`<computes>`の関数で使えます。ただし、複合代入はローカルの`var`でも`<computes>`では使えません（V3512）。

また、失敗コンテキストの中で複合代入して、その後で失敗すると、代入はロールバックされます。

## 割り算と余り
`%`はないので、剰余は`Mod[]`、商は`Quotient[]`を使います。`^`と`++`もありません。

`X / 2`の結果はrationalです。整数の半分がほしい場合は、`Floor(X / 2)`か`Quotient[X, 2]`で出します。負の数では、この2つの結果が違うことがあります。

| `A`、`B` | `Floor(A / B)` | `Ceil(A / B)` | `Quotient[A, B]` | `Mod[A, B]` |
|---|---|---|---|---|
| `7`、`2` | 3 | 4 | 3 | 1 |
| `-7`、`2` | -4 | -3 | -4 | 1 |
| `7`、`-2` | -4 | -3 | -3 | 1 |
| `-7`、`-2` | 3 | 4 | 4 | 1 |

`Mod`の結果は0以上で、`Quotient[A, B] * B + Mod[A, B]`がいつも`A`になります。余りをマイナスにしないので、割る数が負のときに`Quotient`と`Floor`がずれます。

0で割る`Mod[1, 0]`や`Quotient[1, 0]`は失敗します。

## 桁あふれと自作の型
VerseVMのintは、64ビットを超えても折り返しません。ただし、超えた値を文字列にしたり`Mod`や`Quotient`に渡したりすると、実行時エラーで止まります（[int](int.md)）。floatは、あふれるとInfになります（[Inf](Inf.md)）。

自作の型にも、`operator'+'`や`prefix'-'`をモジュール直下の関数として定義できます。ただ、`+`を定義しても`set X += Y`は使えません（V3509）。比較の演算子は定義できないので、書くとV3514です（[オーバーロードの規則](../uefn/01_VerseLanguage/OverloadRules.md)）。

## 関連
[rational](rational.md) ／ [comparison](comparison.md) ／ [int](int.md) ／ [float](float.md) ／ [set](set.md) ／ [オーバーロードの規則](../uefn/01_VerseLanguage/OverloadRules.md)
