# public

> 要約: classを`<public>`にしたのに、別のモジュールから使おうとするとV3593になる、というときの原因を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
X<public>:int = 1
c<public> := class<public>:
var<private> Balance<public>:int = 0
```

`<public>`は、どこからでも使えるようにするアクセス指定子です。structのフィールドとenumの値を除いて、指定しなければinternalになります。

## classだけではメンバーは公開されません
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

shop := module:
    wallet<public> := class<public>:
        var<private> Balance<public>:int = 0

        Deposit<public>(Amount:int)<transacts>:void =
            set Balance += Amount

Use()<transacts>:int =
    Wallet := shop.wallet{}
    Wallet.Deposit(5)
    Wallet.Balance
```

shopモジュールのwalletを、外のUseから使っています。classだけでなく、BalanceとDepositにもそれぞれ`<public>`を付けています。

classがpublicでも、指定の無いメンバーはinternalのままです。

上のshopのように、使う側と同じ場所にあるモジュールは、`<public>`が無くても使えます。その中にさらにモジュールやサブフォルダがある場合は、途中のすべてに`<public>`が必要で、付け忘れるとV3593になります。

## 付けられる場所

場所によって、書けるアクセス指定子と、書かないときの公開範囲が違います。

| 場所 | 書けるもの | 書かないとき |
|---|---|---|
| モジュール直下の定義（定数、関数、型、モジュール） | `<public>` `<internal>` `<scoped {...}>` | internal |
| class・interfaceのメンバー | 上の3つと`<protected>` `<private>` | internal |
| structのフィールド | `<public>`だけ（ほかはV3594） | public |
| enumの値 | 書けません（V3596） | enumと同じ |
| `var<...> X`（書き込みの範囲） | メンバーと同じ | Xの読み取りと同じ |
| `class<...>`（生成と継承の範囲） | `<public>` `<internal>` `<scoped {...}>` `<protected>` | public |
| `struct<...>`・`interface<...>` | `<public>` `<internal>` `<scoped {...}>` | public |
| 関数の中の定義 | 書けません（V3661。`var<...>`はV3641） | — |

`c<public> := class:`のように書くと、型も生成も公開されます。型だけ見せて外で作らせたくない場合は、`c<public> := class<internal>:`にします（[internal](internal.md)）。

## よく出るエラー
| 項目 | 内容 |
|---|---|
| 指定なしのメンバーやモジュール直下の定義 | internal。別のモジュールから使うとV3593 |
| 関数の中の定義に付ける | V3661 |
| 同じ指定の重複 / 別の指定との併用 | V3642 / V3543 |
| internalな型を、publicの関数の引数・戻り値、publicのフィールド、publicな別名`a<public> := c`に使う | V3593 |
| internalなclassを継承した`d<public> := class(c)` | 通ります |
| publicなclassに、デフォルト値の無いinternalのフィールド`X:int` | V3593（下で説明します） |
| overrideしたメンバー | 書けません（V3650） |

### デフォルト値の無いフィールド
`wallet<public> := class:`の中に`X:int`とだけ書くと、V3593になります。外から`wallet{}`を作れるのに、Xの値を渡せないからです。次のどれかで直します。

- `X:int = 0`のようにデフォルト値を付ける
- `X<public>:int`にして、作る側が渡せるようにする
- `class<internal>`にして、同じモジュールの中だけで作る

## 公開後は狭められません

公開した後、公開範囲は広げられますが、狭めることはできません。最初はinternalで作っておいて、APIが固まってからpublicにするのがオススメです。

## 関連
- [internal](internal.md) / [private](private.md) / [protected](protected.md) / [scoped](scoped.md) / [epic_internal](epic_internal.md)
- [アクセス指定子](../uefn/01_VerseLanguage/AccessSpecifiers.md) / [公開後の互換性](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
