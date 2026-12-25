# message（翻訳できる文章の型）

> 要約: 画面に出す文章で`string`を渡したらエラーになった、というときのために、`message`型の作り方と制限を紹介します。
> 対象: UEFN v44.10

## 書き方
```verse
Title<localizes>:message = "Score"
Score<localizes>(Value:int):message = "Score: {Value}"
```

`message`は翻訳できる文章の型で、`<localizes>`を付けた定義でだけ作れます。`string`とは別の型なので、文字列を引数に直接渡すとV3509になります。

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

引数付きの文で`{引数}`の名前の綴りを間違えて、引数でない`{Nope}`のように書いても、型チェックは通ります。そのまま文字として出てしまうので、気をつけてください。引数なしの定数に`{Nope}`と書いた場合は、V3638になります。

## 比べたり連結したりできません

`message`どうしは`=`で比べられず、`+`で連結もできません（V3509）。連結したいときはJoinを使います。比べられないので、mapのキーにもできません（V3509）。

`"{Title}"`のように、普通の文字列へ直接埋め込むこともできません（V3509）。文字列にしたいときは`Localize(Title)`を使います。Printにはmessageをそのまま渡せます。

## stringをmessageにしたいとき
引数がstringだけの関数を用意して、それを通します。

```verse
AsText<localizes>(Text:string):message = "{Text}"
```

`AsText("abc")`で、中身がそのまま入ったmessageになります。中の文字列は翻訳されないので、プレイヤー名や数値のような、翻訳しない文字に使います。

## 変数やフィールドに入れる
messageは、`var`、配列、option、classのフィールドにも入れられます。`Names:[]message = array{TitleA, TitleB}`のように、文の一覧も作れます。引数なしの定数を入れるときは場所を選びませんが、引数付きの関数は、呼べる場所が決まっています（[localizes](localizes.md)）。

## よく出るエラー
| 書いたもの | 結果 |
|---|---|
| `: message`を省く | V3639 |
| 右辺が`"a" + "b"` | V3638（リテラル1つだけ） |
| `{N + 1}`のように式を埋め込む | V3652 |
| 引数の型がclass、enum、`logic`、配列、optionなど | V3509（使える型は[localizes](localizes.md)の表） |
| `string`を`message`の引数、変数、フィールドに入れる | V3509 |
| `message`を返す関数で`string`を返す | V3510 |
| `message{}` | V3593 |
| 関数の中で定義する | V3651 |
| 定義の名前を`message`にする | V3532（同じ所で型の`message`も使うと、V3588も出ます） |

引数ありのmessageは、`<computes>`の関数で作るとV3512になります。引数なしの定数なら、そこでも読めます。

## 関連
- [localizes](localizes.md) / [string](string.md)
- [messageのAPI](../verse-api/Verse/message/README.md) / [ローカライズメッセージ](../uefn/01_VerseLanguage/LocalizedMessages.md)
