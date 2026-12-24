# Verse.Localize

> 要約: `message`を、今の言語の文字列にします。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 使い方
`Print`やUIのテキストは`message`をそのまま受け取るので、普段は使いません。`string`しか受け取らない所に渡すときや、文字数を数えたいときに使います。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

ScoreText<localizes>(Score:int):message = "スコア: {Score}"

# 長い文は小さい文字で出す、などの判断に使う。長さはバイト数で渡す
IsLongText(Text:message, MaxBytes:int)<transacts><decides>:void =
    Localize(Text).Length > MaxBytes

ShowScore(Score:int):void =
    Text := ScoreText(Score)
    if (IsLongText[Text, 15]):
        Print("長い")
```

引数に渡した数は、`"{X}"`で文字列にするときとは書式が違います。`message`では、桁区切りのカンマが付き、小数は3桁までになります。

## 動きと注意点
文字列にすると、あとから言語を切り替えられなくなります。画面に出すまでは`message`のまま持っておきます。

`string`の`Length`はバイト数で、日本語は1文字が3と数えられます。文字数の目安に使うときは気を付けてください。

## 宣言
```verse
# Makes a `string` by localizing `Message` based on the current `locale`.
Localize<native><public>(Message:message)<reads>:string
```

## 関連
- [message](../message/README.md)
- [`<localizes>` メッセージの作り方と制約](../../../uefn/01_VerseLanguage/LocalizedMessages.md)
