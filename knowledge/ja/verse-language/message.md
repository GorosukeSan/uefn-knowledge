# message（翻訳できる文章の型）

> 要約: 画面に出す文章で`string`を渡したらエラーになった、というときのために、`message`型の作り方と制限を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
Title<localizes>:message = "Score"
Score<localizes>(Value:int):message = "Score: {Value}"
```

`message`は翻訳できる文章の型で、`<localizes>`を付けた定義でだけ作れます。`string`とは別の型なので、文字列を直接渡すとV3510になります。

UIや通知のような、プレイヤーに見せる文に使います。文の断片をつなげるのではなく、1つの完全な文として定義します。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

hud_texts := class:
    Title<localizes>:message = "Result"
    Points<localizes>(Value:int):message = "Points: {Value}"

Pick(T:hud_texts, Value:int):message =
    if (Value > 0):
        T.Points(Value)
    else:
        T.Title
```

結果画面の見出しと点数の文をまとめたclassです。点数が0より大きければPointsを、そうでなければTitleを返しています。intの引数は、桁区切り付きで整形されます。

`{引数}`の名前の綴りを間違えて、引数でない`{Nope}`のように書いても、型チェックは通ります。そのまま文字として出てしまうので、気をつけてください。

## 比べたり連結したりできません

`message`どうしは`=`で比べられず、`+`で連結もできません（V3509）。連結したいときはJoinを使います。

## よく出るエラー
| 書いたもの | 結果 |
|---|---|
| `: message`を省く | V3639 |
| 右辺が`"a" + "b"` | V3638（リテラル1つだけ） |
| `{N + 1}`のように式を埋め込む | V3652 |
| 引数の型がclassや`logic` | V3509 |
| `string`を`message`の場所に入れる | V3510 |
| `message{}` | V3593 |
| 関数の中で定義する | V3651 |
| 定義の名前を`message`にする | V3588 |

引数ありのmessageは、`<computes>`の関数で作るとV3512になります。引数なしの定数なら、そこでも読めます。

## 確認したこと
- 公式ドキュメントの記述: 引数でない名前はそのまま文字として出ること、完全な1文として定義すること、intが桁区切り付きで整形されること。

## 関連
- [localizes](localizes.md) / [string](string.md)
- [messageのAPI](../verse-api/Verse/message/README.md) / [ローカライズメッセージ](../uefn/01_VerseLanguage/LocalizedMessages.md)
