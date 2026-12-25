# local（`(local:)` 修飾子）

> 要約: 引数の名前がフィールドとぶつかってエラーになる、というときに使える`(local:)`を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
F((local:)X:int):int = (local:)X
(local:)Y := 1
```

引数やローカルの名前に`(local:)`を付けると、外側の同じ名前（フィールドなど）と区別できます。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

player_score := class:
    var Score:int = 0

    SetScore((local:)Score:int)<transacts>:void =
        set Self.Score = (local:)Score
```

フィールドのScoreと同じ名前の引数を受け取る関数です。`Self.Score`がフィールド、`(local:)Score`が引数を指します。このように、`(local:)X`と`Self.X`の形で両方を指し分けられます。

`(local:)`を付けずに同じ名前の引数を書くと、V3588やV3532になります。

## 付けられるもの

付けられるのは、引数と、関数の中（`block`の中も）のローカル定義です。`var (local:)X:int = 1`や、`for ((local:)I := 0..3)`の変数にも付けられます。

区別できるのは、関数の外にある名前だけです。

| ぶつかる相手 | `(local:)`を付けた結果 |
|---|---|
| classのフィールド、モジュール直下の定数 | 通ります |
| 同じ関数の、外側のブロックのローカル変数 | V3532（別の名前にします） |

名前がぶつかっているときは、使う側にも`(local:)`が要ります。引数を`(local:)X`と宣言して、関数の中で`X`とだけ書くと、V3588になります。ぶつかる相手が無ければ、`X`だけでも通ります。呼ぶ側の書き方は変わりません。

名前付き引数には付けられません（`?(local:)X:int`はV3552）。

classのフィールドに付けると、V3612の「You can only use (local:) in a function」というエラーになります。

`local`という名前自体は予約語です。`local := 1`と書くとV3514になり、その`local`を使った所ではV3672も出ます。

## 使いどころ

`(local:)`はdigestの引数名にも使われています。公式ドキュメントでは、標準ライブラリにあとから名前が追加されても衝突しないようにする書き方として紹介されています。

とはいえ、まずは具体的な名前にできないかを考えて、できないときに使うのがオススメです。

## 関連
- [Self](self.md) / [using](using.md)
- [継承・overrideの規則](../uefn/01_VerseLanguage/InheritanceAndOverride.md) / [名前解決とモジュール](../uefn/01_VerseLanguage/NameResolutionAndModules.md)
