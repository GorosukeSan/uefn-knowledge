# localizes（翻訳対象の message を作る）

> 要約: 画面に文字を出そうとしたら`message`型を求められた、というときの`<localizes>`の書き方とエラーを紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
Title<localizes>:message = "Hello"
Score<localizes>(Value:int):message = "Score: {Value}"
```

`<localizes>`は、文字列を翻訳対象の`message`にする指定子です。引数を付けた形は、置換文字列を作る関数になります。

型指定の`:message`は必ず書き、右辺に書けるのは文字列リテラルだけです。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

Title<localizes>:message = "Welcome"

Score<localizes>(Value:int):message = "Score: {Value}"

# 引数付きの message は、失敗コンテキストや transacts の関数の外で作る
MakeScoreText(Value:int):message =
    Score(Value)
```

固定の文言のTitleと、点数を差し込むScoreです。UIやデバイスのメッセージのような、画面に出す文言に使います。ログや内部IDには使いません。

`{Value}`のように引数の名前を書くと、値に置き換わります。intの引数は桁区切り付きで表示されます。

引数付きの形で、引数でない名前を`{Name}`と書いた場合は置換されず、そのまま文字になります。引数なしの定数に`{Name}`と書くとV3638です。

波かっこの文字を出したいときは`\{`と`\}`にします。ただ、UEFNの外のVerse実行環境では、`\{Value\}`のように中身が引数と同じ名前だと、値に置き換わりました。引数と違う名前にしておくと安心です。

## 呼べる場所に注意

引数なしの定数は、`<transacts>`の関数でも使えます。

引数付きの関数は、ロールバックできない処理として扱われます。そのため、呼べる場所が決まっています。

| 呼ぶ場所 | 引数付きの`Score(1)` |
|---|---|
| 指定子なしの関数、`<suspends>`の関数 | 通ります |
| 指定子なしの関数の、`if`や`else`、`for`の本体 | 通ります |
| `<transacts>`、`<computes>`の関数 | V3512 |
| `if`の条件、`option{}`の中 | V3512 |
| フィールドのデフォルト値、モジュール直下の定数の右辺 | V3582 |

`<transacts>`の関数の中で文を作りたい場合は、値だけを返して、指定子なしの関数で`message`にします。

## 付けられる場所
| 場所 | 可否 |
|---|---|
| モジュール直下の定数・関数、class・interfaceのメンバー | 可 |
| structのメンバー | 引数なしの定数だけ可（引数付きはV3603） |
| 関数の中（ローカル） | 不可（V3651） |
| `var` | 不可（V3502 / V3509） |

## よく出るエラー
| 書いたもの | 結果 |
|---|---|
| `M<localizes> := "hi"`（型なし） | V3639とV3560 |
| `{N + 1}`のような式、`{Player.Name}`のようなドット付きの名前 | V3652（計算は先に済ませて引数で渡す） |
| `M<localizes><computes>(N:int):message` | V3596 |
| `M<localizes>(N:int)<computes>:message` | 通りますが、呼べる場所は変わりません（`<computes>`の関数からはV3512） |
| 右辺が文字列定数`S` | V3638（リテラルだけ） |
| 型を`string`にする | V3509 |
| 知らないエスケープ`\q` | V3100 |

右辺は、`"A" + "B"`のような文字列の連結にもできません。

## 引数に使える型

| 引数の型 | 結果 |
|---|---|
| `string`、`int`、`float` | 使えます（公式ドキュメントに載っているのはこの3つ） |
| `message`、`agent`、`player` | 型チェックを通ります |
| 範囲を絞った`type{X:int where X > 0}` | 型チェックを通ります |
| `logic`、`char`、`rational`、enum、class、`entity` | V3509 |
| `?int`、`[]int`、`[]string` | V3509 |

使えない型は、文の中で`{引数}`を使っていなくてもV3509になります。enumや配列は、先に`string`にしてから渡してください。

`Score<localizes>(?Value:int = 0):message`のように、名前付き引数とデフォルト値も使えます。

## 子classで文を変える
親に`Title<localizes>:message`がある場合、子で`Title<localizes><override>:message = "..."`と書けば、文だけを差し替えられます。親の方は、文を書いていても、書いていなくても大丈夫です。子でも`<localizes>`が必要で、忘れるとV3509になります。

## 関連
- [message](message.md) / [string](string.md) / [effects](effects.md)
- [ローカライズメッセージ](../uefn/01_VerseLanguage/LocalizedMessages.md)
