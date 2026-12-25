# private

> 要約: このclassの外から触らせたくない、という値に使う`<private>`と、子classからも使えなくなる点を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
X<private>:int = 1
var<private> Y:int = 1
```

`<private>`は、定義したclassやinterfaceの中でだけ使えるアクセス指定子です。子クラスからも使えません。

## 読めるけれど書けない値
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

bank_account := class:
    var<private> Balance<public>:int = 0

    Deposit<public>(Amount:int)<transacts>:void =
        set Balance += Amount

    # 同じ class の別インスタンスは読める
    Richer<public>(Other:bank_account)<reads><decides>:void =
        Balance > Other.Balance

Read(Account:bank_account)<reads>:int =
    Account.Balance
```

`var<private> Balance<public>`は、外から読めて書けない値になります。残高を増やせるのはDepositだけなので、知らない所で書き換えられることがなくなります。

Richerでは、同じclassの別インスタンスのBalanceを読んでいます。classが同じなら、ほかのインスタンスの`private`も読めます。

`var<private> X:int`のように読み取りの指定を書かない場合は、読み取りがinternalになるので、同じモジュールから読めます。

## デフォルト値が要ります
`X<private>:int`のように、`<private>`のフィールドをデフォルト値なしで書くと、V3593になります。`c{X := 2}`のように外から値を渡せないので、作れないclassになってしまうからです。`X<private>:int = 0`のようにデフォルト値を付けてください。`<protected>`のフィールドも同じです。

作るときに外から値を渡したいけれど、後から書き換えられたくない場合は、`var<private> X<public>:int = 0`にします。`c{X := 5}`のように最初の値は渡せて、外からの`set`はV3509になります。

## 子クラスに使わせたいとき

子クラスから使うつもりで`<private>`にしてしまうと、V3593になります。子クラスに使わせたい場合は`<protected>`、同じモジュールの仲間に使わせたい場合は何も指定しません。

また、`var<public> X<private>`のように、書き込みの範囲を読み取りより広くしても意味がありません。読めない所からは、書き換えもできないからです（V3593）。

## 付けられる場所
| 場所 | 可否 |
|---|---|
| class・interfaceのメンバー、varの読み書き | 可 |
| モジュール直下の定義・モジュール | 不可（V3594） |
| structのメンバー | 不可（V3594） |

## よく出るエラー
| 書いたもの | 結果 |
|---|---|
| classの外の関数から`O.X` | V3593 |
| 子クラスから使う | V3593 |
| 生成で`c{X := 2}`と指定 | V3593 |
| 子クラスのメソッドから、親の型の値`O.X`を読む | V3593 |
| 拡張メソッド`(B:b).Get()`の中で`B.X` | V3593（classの外の関数なので） |
| 子クラスが、親のprivateと同じ名前のフィールドや、同じ形のメソッドを宣言 | V3593（`<override>`を付けても同じ） |
| 子クラスが、親のprivateメソッドと同じ名前で、引数の型が違うメソッドを宣言 | 通ります |
| `var<private> X<public>`を外から`set` | V3509 |
| 実装の無い`F<private>():int`を持つinterfaceを実装する | V3593（overrideできません） |

同じ名前がぶつかるので、継承される前提のclassでは、privateの名前もほかと重ならないものにしておくと安心です。開発中のUE6のコンパイラでは、`<override>`を付けなければ、同じ名前の宣言が通ります。

## 関連
- [protected](protected.md) / [public](public.md) / [internal](internal.md) / [var](var.md)
- [アクセス指定子](../uefn/01_VerseLanguage/AccessSpecifiers.md)
