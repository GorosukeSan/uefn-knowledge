# float

> 要約: `0.1 + 0.2 = 0.3`が失敗する、intを足すとエラーになる、といった`float`の扱いで困りやすい所を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
# 断片
1.5        -0.0       1.0e308
1e3        1.5E3      2.5e-3      # 指数があれば小数点が無くても float
42f64      1.5f64                 # 接尾辞は f64 だけ
```

`float`は64ビットの浮動小数点数です。`2.0f`はV3109、`1.`と`.5`はV3100になります。

最大値を超える`1.0e309`のようなリテラルはV3554で、`1.0e-400`のように小さすぎる値は0.0になります。

## intと混ぜて計算するとき
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

float_demo_device := class(creative_device):
    # int は * 1.0 で float にする
    Average(Sum:int, Count:int)<computes><decides>:float =
        Count > 0
        (Sum * 1.0) / (Count * 1.0)

    OnBegin<override>()<suspends>:void =
        if (Value := Average[7, 2]):
            Print("average={Value}")
```

合計と個数から平均を出す関数です。intからfloatへ変換する関数はv44.10時点で無いので、`I * 1.0`のように掛けて変換します。

`I + 0.5`はV3509、`X:float = 1`はV3510になります。自動では変換されないというわけです。2の53乗を超えるintは、変換すると精度が落ちます。

逆にfloatからintへは、`Int[]`、`Floor[]`、`Ceil[]`、`Round[]`を使います。InfやNaNでは失敗し、int64の外の値は実行時エラーです。

`I = 3.0`のような比較は型エラーにならず、常に失敗するので注意してください。

## 0で割っても失敗しません

0で割ってもエラーにも失敗にもならず、符号は割られる数で決まります。そのため`1.0 / -0.0`は`+Inf`になります（IEEEとは違います）。`-Inf`を期待しないようにしましょう。

`-0.0 = 0.0`は成功し、`-0.0 < 0.0`は失敗します。mapのキーとしても同じキーです。NaNは自分自身と等しくなります。

## 誤差と比較

`0.1 + 0.2 = 0.3`は失敗します。足す順番で結果が変わることもあります。

また、2の53乗を超える整数は表せないので、`9007199254740992.0 + 1.0`は同じ値になります。

## 文字列にするとき

文字列化は小数6桁固定で、指数表記にはなりません。非常に小さい値と`-0.0`は`0.000000`になります。ちょうど中間の値は偶数へ丸めるので、`{0.0078125}`は`0.007812`です。

表示した文字列どうしで値を比べると、6桁に丸まった後の比較になってしまいます。

`ToString(float)`と`"{X}"`は`<reads>`なので、`<computes>`の関数で使うとV3512です。

## 関連
[Inf](Inf.md) ／ [NaN](NaN.md) ／ [int](int.md) ／ [arithmetic](arithmetic.md) ／ [comparison](comparison.md) ／ [rational](rational.md)
