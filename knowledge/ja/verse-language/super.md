# super

> 要約: オーバーライドの中から親の処理も呼びたいときの`(super:)`と、間違えやすい`super{}`との違いを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

greeter := class:
    Greet():string =
        "hello"

polite_greeter := class(greeter):
    Greet<override>():string =
        Base := (super:)Greet()
        "{Base}, friend"
```

`polite_greeter`のGreetは、まず`(super:)Greet()`で親の"hello"を受け取り、後ろに言葉を足して返します。親の処理を丸ごと書き直さなくて済むというわけです。

## 書き方
```verse
# 断片
Method<override>():void =
    (super:)Method()
Other := super{}
```

親の実装は`(super:)メソッド()`の形で呼びます。一方の`super{}`は親classの新しいインスタンスを作る、別のものです。

もし親の呼び出しのつもりで`super{}.Greet()`と書くと、今のオブジェクトではなく、別のインスタンスで実行されてしまいます。`super.Greet()`という書き方もできません。

## 決まり

| 書いたもの | 結果 |
|---|---|
| overrideの中で同じ名前の`(super:)F()` | 通る |
| 別の名前の`(super:)H()`、overrideでないメンバー | V3612 |
| `super.F()` | V3506 |
| 親の無いclassの`super{}` | V3574 |
| 定義の名前に`super` | V3514 |

`(super:)`は、今のオブジェクトで親の実装を実行します。親の実装の中で呼ぶメソッドがオーバーライドされていれば、派生の方が呼ばれます。

`super{}`を使う場合は、`<transacts>`が必要です。

## interfaceの場合

interfaceを実装したclassのoverrideでも、`(super:)`を書けます。interfaceの名前で`(i:)F()`と書いても親の実装は呼ばれず、警告V2003が出ます。

## 関連
- [class](class.md) / [Self](self.md) / [interface](interface.md) / [override](override.md)
- [継承・overrideの規則](../uefn/01_VerseLanguage/InheritanceAndOverride.md)
