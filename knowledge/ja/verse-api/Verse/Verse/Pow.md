# Verse.Pow

> 要約: べき乗を計算します。`Pow(2.0, 10.0)`は`1024.0`です。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
レベルが上がるごとに必要な経験値を1.2倍にする、といった増え方を作れます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# レベル 1 は 100、そのあとは 1.2 倍ずつ増える
GetRequiredExperience(Level:int)<transacts>:int =
    if (Required := Round[100.0 * Pow(1.2, (Level - 1) * 1.0)]):
        Required
    else:
        100
```

`int`用は無いので、回数は`Level * 1.0`のように`float`に直して渡します（v44.10）。

## 動きと注意点
- 失敗はしません。負の数に小数のべき乗を使うと`NaN`になります。3乗根のつもりで書いた`Pow(-8.0, 1.0 / 3.0)`も`NaN`です（v44.00）。負の数の3乗根は`Sgn(X) * Pow(Abs(X), 1.0 / 3.0)`で出します。
- `Pow(0.0, 0.0)`は`1.0`です（v44.00）。
- レベルのように増え続ける値では、結果もすぐに大きくなります。上限を決めておくと安全です。

## 宣言
```verse
@vm_no_effect_token
@rtfm_always_open
# Returns `A` to the power of `B`.
Pow<native><public>(A:float, B:float)<reads><predicts>:float
```

## 関連
- [float](../float/README.md)
