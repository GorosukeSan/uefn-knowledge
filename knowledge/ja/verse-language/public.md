# public

> 要約: classを`<public>`にしたのに、別のモジュールから使おうとするとV3593になる、というときの原因を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
X<public>:int = 1
c<public> := class<public>:
var<private> Balance<public>:int = 0
```

`<public>`は、どこからでも使えるようにするアクセス指定子です。指定しなければinternalになります。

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

classがpublicでも、指定の無いメンバーはinternalのままです。入れ子のモジュールやサブフォルダの場合は、経路上のすべてに`<public>`が必要で、途中で付け忘れるとV3593になります。

## 付けられる場所

モジュール直下の定義（定数、関数、型、モジュール）、class・interface・structのメンバー、`var`の読み書きに付けられます。`class<public>`と書いた場合は、コンストラクタの公開範囲です。

## よく出るエラー
| 項目 | 内容 |
|---|---|
| 指定なし | internal。別のモジュールから使うとV3593 |
| 関数の中の定義に付ける | V3661 |
| 同じ指定の重複 / 別の指定との併用 | V3642 / V3543 |
| internalな型をpublicの関数の戻り値にする | V3593 |
| overrideしたメンバー | 書けません（V3650） |

## 公開後は狭められません

公開した後、公開範囲は広げられますが、狭めることはできません。最初はinternalで作っておいて、APIが固まってからpublicにするのがオススメです。

## 関連
- [internal](internal.md) / [private](private.md) / [protected](protected.md) / [scoped](scoped.md) / [epic_internal](epic_internal.md)
- [アクセス指定子](../uefn/01_VerseLanguage/AccessSpecifiers.md) / [公開後の互換性](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
