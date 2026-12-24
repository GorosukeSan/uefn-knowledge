# float

> 要約: 小数を表す組み込みの型です。0で割ってもエラーにならず、`Inf`や`NaN`になって計算が続きます。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使いどころ
時間、距離、割合に使います。個数やスコアのように数える物は、誤差の出ない[int](../../../verse-language/int.md)にします。書き方の基本は[float（言語）](../../../verse-language/float.md)にあり、このページでは、値がおかしくなる所と、その止め方をまとめます。

## 使い方
割り算の結果を画面に出したり、`int`にしたりする前に、有限の値かどうかを`IsFinite[]`で確かめます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

accuracy_counter := class:
    var Shots:int = 0
    var Hits:int = 0

    # 命中率。1 発も撃っていなければ 0
    GetRate()<transacts>:float =
        Rate := (Hits * 1.0) / (Shots * 1.0)
        if (Value := Rate.IsFinite[]):
            Value
        else:
            0.0
```

まだ1発も撃っていないと、`0.0 / 0.0`で`NaN`になります。`IsFinite[]`は、有限なら値をそのまま返し、`NaN`や`Inf`なら失敗するので、ここで0に置き換えられます。0で割ったときに失敗するのは、`int`どうしの割り算だけです。`float`の割り算は、何も知らせずに先へ進みます。

## 数値の変換
`int`から`float`へは、`I * 1.0`と掛けます。`I + 0.0`は型が合わず、コンパイルできません。

`float`から`int`へは4つの関数があり、`.5`と負の数で答えが変わります。どれも`NaN`と`Inf`では失敗します。

| 関数 | 向き | 1.7 | -1.7 | 2.5 |
| --- | --- | --- | --- | --- |
| [Round](../Verse/Round.md) | 近い方。ちょうど半分なら偶数 | 2 | -2 | 2 |
| [Floor](../Verse/Floor.md) | 小さい方 | 1 | -2 | 2 |
| `Ceil` | 大きい方 | 2 | -1 | 3 |
| [Int](../Verse/Int.md) | 0に近い方 | 1 | -1 | 2 |

## 動きと注意点
- `1.0 / 0.0`は`Inf`、`0.0 / 0.0`は`NaN`です。大きすぎる計算も`Inf`になります（v44.00）。
- `NaN`かどうかは`X = NaN`で確かめられます。Verseでは`NaN = NaN`が成り立つので、ほかの言語で使う`X <> X`では見つかりません。`NaN`と`<`や`>`で比べると、どちらも失敗します。
- 計算した値を`=`で比べると、誤差で外れます。0に近いかは`X.IsAlmostZero[0.001]`、2つが近いかは[IsAlmostEqual](../Verse/IsAlmostEqual.md)で見ます。最後の引数は許容する誤差で、ちょうどその値までが成功です。
- `Sqrt(-1.0)`や`Ln(0.0)`のように計算できない入力でも、多くの関数は失敗せずに`NaN`や`Inf`を返します。使う関数の一覧は[Verseモジュール](../Verse/README.md)にあります。
- `-0.0`と`0.0`は等しく、表示も同じです。

## 関数
| 関数 | 説明 |
| --- | --- |
| `IsFinite`（拡張） | 有限ならその値を返す。`NaN`と`Inf`では失敗する |
| `IsAlmostZero`（拡張） | 0との差が、渡した値以下なら成功する。`NaN`では失敗する |

## 関連
- [float](../../../verse-language/float.md)
- [比較・数値・文字列の落とし穴](../../../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)
