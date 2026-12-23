# private

> 要約: このclassの外から触らせたくない、という値に使う`<private>`と、子classからも使えなくなる点を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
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

`var<private> X:int`のように読みの指定を書かない場合は、読みがinternalになるので、同じモジュールから読めます。

## 子クラスに使わせたいとき

子クラスから使うつもりで`<private>`にしてしまうと、V3593になります。子クラスに使わせたい場合は`<protected>`、同じモジュールの仲間に使わせたい場合は何も指定しません。

また、`var<public> X<private>`のように、書きを読みより広くするのはやめましょう。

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
| 子クラスが親のprivateと同じ名前のフィールドを宣言 | 通ります |
| `var<private> X<public>`を外から`set` | V3509 |
| interfaceの`<private>`メソッドを実装先でoverride | V3593 |

## 関連
- [protected](protected.md) / [public](public.md) / [internal](internal.md) / [var](var.md)
- [アクセス指定子](../uefn/01_VerseLanguage/AccessSpecifiers.md)
