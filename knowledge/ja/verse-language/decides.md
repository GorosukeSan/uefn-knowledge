# decides

> 要約: `<decides>`の関数を呼んだらエラーになる、というときのために、角かっこでの呼び方と一緒に書く指定子を紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 書き方
```verse
# 断片
名前(引数)<decides><transacts>:戻り値型      # 順はどちらでもよい
名前(引数)<computes><decides>:戻り値型       # 状態に触らない判定
Use(G(:int)<computes><decides>:int)         # 関数の型にも書ける
```

`<decides>`は、失敗する可能性がある関数に付ける効果指定子です。呼ぶときは`F[]`のように角かっこを使い、失敗コンテキストの中でだけ書けます。

関数、メソッド、interfaceのメソッド、関数の型、[constructor](constructor.md)に付けられます。`class<decides>`のようなclassの指定はできません（V3512）。

## 使用例
（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

decides_demo_device := class(creative_device):
    # false を返す代わりに失敗する
    Positive(Value:int)<computes><decides>:int =
        Value > 0
        Value

    # 失敗を option の値にする
    AsOption(Value:int)<computes>:?int =
        option{ Positive[Value] }

    OnBegin<override>()<suspends>:void =
        if (Result := Positive[5]):
            Print("ok {Result}")
        if (not Positive[-1]):
            Print("negative rejected")
        if (Value := AsOption(2)?):
            Print("value {Value}")
```

Positiveは、falseを返す代わりに失敗する関数です。`Value > 0`が成り立たなければそこで失敗し、`if`の中身は実行されません。

「失敗したら」は`not F[]`の形で書けます。`option{F[1]}`のように包めば、失敗を`?t`の値として持ち運ぶこともできます。

## computesかtransactsも一緒に書く

`<decides>`だけを付けた関数は、no_rollbackのままです。その状態で`if (F[])`と呼ぶと、V3512になってしまいます。

`<computes>`か`<transacts>`（または`<reads>`）を、一緒に書いてあげましょう。`<suspends><decides>`のように、待つ効果と一緒には書けません（V3656）。

## 呼び方の間違い

つい`F(x)`と書きたくなりますが、`F(1)`のように丸かっこで呼ぶとV3511です。逆に、`<decides>`でない関数を`F[1]`と呼んでもV3511になります。

失敗コンテキストの外で`F[]`を書くと、V3512です。`<decides>`の関数の中ではそのまま呼べて、失敗は呼び出し元へ伝わります。

## 失敗するとsetは戻る

失敗すると、そのコンテキストの中で行った`set`は巻き戻ります（[failure](failure.md)）。途中まで書き換えた値が残らないので、自分で元に戻す処理はいりません。

これは条件を並べた`if`でも同じです。1つ目と2つ目の条件で`set`して3つ目の条件で失敗した場合は、2つの`set`が戻ってから、elseに進みます。

## そのほかの注意

戻り値が`void`の`<decides>`関数では、`if`の中に`return`を書くとV3535になります。

overrideで`<decides>`を足すと、V3532やV3523になります。外すほうは通ります。

## 確認したこと
- 確認済み（v44.10）: 失敗した関数の中の`set`は戻り、成功した場合は残ること。
- 確認済み（v44.10）: `if`の3つ目の条件で失敗すると、前の2つの`set`も戻ってからelseに進むこと。

## 関連
[failure](failure.md) ／ [if](if.md) ／ [option](option.md) ／ [effects](effects.md) ／ [transacts](transacts.md) ／ [computes](computes.md) ／ [suspends](suspends.md) ／ [constructor](constructor.md)
