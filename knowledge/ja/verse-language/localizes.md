# localizes（翻訳対象の message を作る）

> 要約: 画面に文字を出そうとしたら`message`型を求められた、というときの`<localizes>`の書き方とエラーを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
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

`{Value}`のように引数の名前を書くと、値に置き換わります。引数でない名前を`{Name}`と書いた場合は置換されず、そのまま文字になります。intの引数は桁区切り付きで表示されます。

## 呼べる場所に注意

引数なしの定数は、`<transacts>`の関数でも使えます。

引数付きの関数を`<transacts>`や`<computes>`の関数で呼ぶと、V3512になります。`if`の条件や`option{}`の中でも呼べないので、指定子なしの関数で作ってあげましょう。

## 付けられる場所
| 場所 | 可否 |
|---|---|
| モジュール直下の定数・関数、classのメンバー | 可 |
| 関数の中（ローカル） | 不可（V3651） |
| `var` | 不可（V3502 / V3509） |

## よく出るエラー
| 書いたもの | 結果 |
|---|---|
| `M<localizes> = "hi"`（型なし） | V3560 |
| 右辺が文字列定数`S` | V3638（リテラルだけ） |
| 型を`string`にする | V3509 |
| 知らないエスケープ`\q` | V3100 |

右辺は、`"A" + "B"`のような文字列の連結にもできません。

## 引数に使える型

引数に使える型は、string、int、floatです。messageとplayerも型チェックは通りますが、UEFNでの表示はまだ確認していません。logicを引数にするとV3509です。

## 確認したこと
- 公式ドキュメントの記述: 引数に使える型はstring・int・floatであること。引数でない名前の`{Name}`はそのまま文字になること。intは桁区切り付きで表示されること。
- 型チェックで確認: messageとplayerの引数が型チェックを通ること（UEFNでの表示は未確認）。

## 関連
- [message](message.md) / [string](string.md) / [effects](effects.md)
- [ローカライズメッセージ](../uefn/01_VerseLanguage/LocalizedMessages.md)
