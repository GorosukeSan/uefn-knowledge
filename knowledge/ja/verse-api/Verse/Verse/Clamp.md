# Verse.Clamp

> 要約: 値を、決めた範囲の中に収めます。`int`用と`float`用があります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
体力を0〜最大値に収める、割合を0〜1に収める、といった場面で使います。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

shield_gauge := class:
    MaxShield:float = 100.0
    var Shield:float = 50.0

    # 回復は正、ダメージは負の値で渡す
    Add(Amount:float):void =
        set Shield = Clamp(Shield + Amount, 0.0, MaxShield)

    GetRatio()<transacts>:float =
        Clamp(Shield / MaxShield, 0.0, 1.0)
```

## 動きと注意点
- 範囲の2つの値は、逆の順で渡しても同じ結果です。`Clamp(5, 3, 0)`は`3`です。
- `NaN`を範囲の中に戻す用途には頼らないでください。0で割るなどして`NaN`になる可能性がある値は、先に`IsFinite[]`で確かめます。

## 宣言
```verse
# Constrains the value of `Val` between `A` and `B`. Robustly handles different argument orderings.
# Returns the median of `Val`, `A`, and `B`, such that comparisons with `NaN` operate as if `NaN > +Inf`.
Clamp<public>(Val:float, A:float, B:float)<computes><predicts>:float = external {}

@rtfm_always_open
# Constrains the value of `Val` between `A` and `B`. Robustly handles different argument orderings.
# Returns the median of `Val`, `A`, and `B`.
Clamp<native><public>(Val:int, A:int, B:int)<computes><predicts>:int
```

## 関連
- [Lerp](Lerp.md)
- [float](../float/README.md)
