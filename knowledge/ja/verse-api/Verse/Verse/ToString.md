# Verse.ToString

> 要約: 数値や文字を文字列にします。`"{Value}"`と書いても、同じ文字列になります。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
文の中に入れるなら`"{Value}"`の方が短く書けます。`ToString`を使うのは、数の配列を文字列の配列にするときのように、値だけを文字列にしたいときです。

`float`は必ず小数点以下が6桁になります。`1.5`は`1.500000`です。桁を減らして見せたいときは、自分で整数の部分と小数の部分に分けます。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

# 0 以上の値を、小数点以下 1 桁で表示する。12.34 なら「12.3」
FormatOneDecimal(Value:float)<transacts><decides>:string =
    Tenths := Round[Value * 10.0]
    Whole := Floor(Tenths / 10)
    Fraction := Mod[Tenths, 10]
    "{Whole}.{Fraction}"
```

## 動きと注意点
- 大きな値も`100000000000000000000.000000`のように、全部の桁が並びます。`NaN`と`Inf`は、そのまま`NaN`、`Inf`と出ます（v44.00）。
- 表示が同じでも、値が等しいとは限りません。小数第7位より下の違いは見えなくなります。
- プレイヤーに見せる数値を`message`の引数で渡すと、桁区切りのカンマなどが付いた、言語に合わせた表示になります（[Localize](Localize.md)）。

## 宣言
```verse
# Makes a `string` representation of `Val`.
ToString<native><public>(Val:float)<reads><predicts>:string

# Makes a printable `string` representation of `Val`.
ToString<native><public>(Val:int)<computes><predicts>:string

# Returns `String` without modification.
ToString<public>(String:string)<computes><predicts>:string = external {}

# Makes a `string` from `Character`.
ToString<native><public>(Character:char)<computes><predicts>:string
```

## 関連
- [Join](Join.md)
- [`<localizes>` メッセージの作り方と制約](../../../uefn/01_VerseLanguage/LocalizedMessages.md)
