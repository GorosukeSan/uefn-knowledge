# Inf

> 要約: 最小値を探すときの初期値に無限大を使いたい、0で割ったら何が返るのか、というときの`Inf`を紹介します。
> 対象: UEFN v44.00 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
Best:float = Inf
Worst:float = -Inf
```

`Inf`は正の無限大のfloat定数で、負の無限大は`-Inf`と書きます。定数も演算も`<computes>`で使えます。

`1.0 / 0.0`や`1.0e308 * 10.0`のように、0で割ったりあふれたりしてもInfになり、エラーにはなりません。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

inf_demo_device := class(creative_device):
    # Inf を番兵にして最小値を探す。空なら Inf のまま
    MinOf(Values:[]float)<transacts>:float =
        var Best:float = Inf
        for (X : Values):
            set Best = Min(Best, X)
        Best

    OnBegin<override>()<suspends>:void =
        Result := MinOf(array{3.0, -1.0})
        if (Result.IsFinite[]):
            Print("min={Result}")
```

最初の値をInfにしておいて、小さい値が来るたびに置き換えていく、最小値の探し方です。配列が空だとInfのまま返るので、有限かどうかを確かめてから表示しています。調べ方は`X.IsFinite[]`の形です。

`IsFinite[X]`の形で書くとV3506になります。

## intには無限大がありません

`X:int = Inf`はV3510です。intで「まだ値が無い」を表したいときは、`?int`を使いましょう（[option](option.md)）。

## 演算の結果

`Inf + 1.0`はInf、`1.0 / Inf`は0.0です。`Inf - Inf`、`Inf * 0.0`、`Inf / Inf`、`0 * Inf`はNaNになります（[NaN](NaN.md)）。

`Inf = Inf`と`Inf > 1.7976931348623157e308`は成功し、`Inf < NaN`は失敗します。

Max、Min、Abs、Sqrtは、Infを普通の値として扱います。`Clamp(Inf, 0.0, 1.0)`は1.0です。

`1.0 / -0.0`も`+Inf`になるので、この書き方で`-Inf`を作ることはできません（[float](float.md)）。

## intに変換するとき

`Int[]`、`Floor[]`、`Ceil[]`、`Round[]`は、Infでは失敗します。これは実行時エラーではありません。一方、大きすぎる有限の値は実行時エラーになります。

## 確認したこと
- 確認済み（v44.00）: `{Inf}`は`Inf`、`Inf - Inf`は`NaN`と表示され、`Int[Inf]`は失敗し、`Clamp(-Inf, 0.0, 1.0)`は0.0になること。

## 関連
[NaN](NaN.md) ／ [float](float.md) ／ [int](int.md) ／ [option](option.md)
