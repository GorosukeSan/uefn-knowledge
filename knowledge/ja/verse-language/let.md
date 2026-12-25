# let（アーキタイプの中の一時的な値）

> 要約: クラスを組み立てるときに同じ計算を何度も書きたくない、というときの`let`と、関数の中で書くとエラーになる理由を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
p{let{A := 2}, X := A, Y := A * 2}

p:
    let:
        A := 2
    X := A
```

`let`は、アーキタイプ（`型{...}`）の中で、フィールドに使う途中の計算結果に名前を付ける書き方です。波かっこの形とインデントの形の、どちらでも書けます。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

square := class:
    Side:int = 0
    Area:int = 0

MakeSquare(S:int)<transacts>:square =
    square:
        let:
            Doubled := S * 2
        Side := Doubled
        Area := Doubled * Doubled

AreaOf()<transacts>:int =
    MakeSquare(3).Area
```

辺の長さを2倍にした値をDoubledにして、SideとAreaの両方で使っています。複数のフィールドで同じ計算結果を使うときや、式が長くなるときに便利です。

アーキタイプの前でローカル変数に入れておく書き方でも大丈夫です。

## 使える場所はアーキタイプだけ

他の言語の`let`のつもりで関数の中に`let:`を書くと、V3502になります。モジュール直下ではV3560です。ローカル変数は`X := 式`で書きます。

## 名前が使える範囲

`let`で宣言した名前は、同じアーキタイプの後ろのフィールドで何度でも使えます。外から使おうとするとV3506です。

`let`はフィールドではないので、作った値はオブジェクトに残りません。

中に書けるのは定義だけで、`let{ 1 + 1 }`のように式を書くとV3560になります。

## 関連
- [archetype](archetype.md) / [class](class.md) / [var](var.md)
