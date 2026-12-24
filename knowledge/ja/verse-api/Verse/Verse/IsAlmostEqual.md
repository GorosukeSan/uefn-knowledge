# Verse.IsAlmostEqual

> 要約: 2つの`float`の差が、決めた値以下なら成功します。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
計算した`float`は、見た目が同じでも`=`では一致しないことがあります。`0.1 + 0.2`は`0.3`と等しくなりません。どのくらいの差なら同じと見なすかを、3つ目の引数で渡します。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# ドアが閉じきったと見なせるか。差が 0.5 度までなら閉じている
IsDoorClosed(CurrentDegrees:float, ClosedDegrees:float)<computes><decides>:void =
    IsAlmostEqual[CurrentDegrees, ClosedDegrees, 0.5]
```

## 動きと注意点
- 許す差にはデフォルト値が無く、毎回渡します。値の大きさに合わせて決めてください。座標なら`1.0`（1 cm）、割合なら`0.001`くらいが目安です。
- 許す差には余裕を持たせます。`IsAlmostEqual[1.0, 1.01, 0.01]`は、ちょうど`0.01`の差に見えますが、誤差のため失敗します。
- `NaN`が混ざると失敗します。`Inf`どうしも失敗します。
- 0に近いかだけを見るなら、`X.IsAlmostZero[0.001]`の方が短く書けます（[float](../float/README.md)）。

## 宣言
```verse
# Succeeds if `Val1` and `Val2` are within `AbsoluteTolerance` of each other.
IsAlmostEqual<public>(Val1:float, Val2:float, AbsoluteTolerance:float)<computes><decides><predicts>:void = external {}
```

## 関連
- [float](../float/README.md)
- [比較・数値・文字列の落とし穴](../../../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)
