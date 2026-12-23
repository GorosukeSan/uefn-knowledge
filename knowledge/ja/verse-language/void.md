# void

> 要約: 戻り値の要らない関数に書く`void`が、引数では「何でも受け取る」型になることを紹介します。
> 対象: UEFN v44.10 ／ 確かさ: 単体実行で確認

## 使用例
（型チェック済み・v44.10）
```verse
using { /Verse.org/Simulation }

on_hit := type{_(:int):void}

Ignore(Value:int):void = {}

Run():void =
    Callback:on_hit = Ignore
    Callback(3)
```

`on_hit`は、intを受け取って何も返さないコールバックの型です。戻り値を使わないコールバックや、結果を返さない手続きには`void`を書きます。

`void`は「値に意味が無い」ことを表す型です。値の要らない`<decides>`の関数にも使います。

## 書き方
```verse
# 断片
F():void = 1
X:void = 2
```

戻り値を`void`にすると、本体の値は捨てられます。そのため、`F():void = 1`も通ります。

## 引数のvoidは何でも受け取る

引数を`void`にすると、`"a"`でも`1`でも渡せます。ただ、`X:void`に入れた値は、あとから取り出せません。

また、何でも受け取るので、他の型とオーバーロードすることもできません。

## 決まり

| 書いたもの | 結果 |
|---|---|
| `F():void = 1` | 通る（値は捨てられる） |
| `void`の引数に`"a"`や`1` | 通る |
| `[]void`に型の違う値を並べる | 通る |
| `void`の値を別の型の変数に入れる | V3509 |
| `int->int`の関数を`type{_(:int):void}`に入れる | 通る |
| `tuple()`を返す関数`F`を使って`G():void = F()`と書く | 通る |
| 定義の名前に`void` | V3514 |

ちなみに、`else`の無い`if`の値もvoidです。

## 確認したこと
- 確認済み（v44.10）: voidを返す関数の値と、何でも受け取る引数は、UEFNのセッションでも同じだったこと。

## 関連
- [any](any.md) / [type](type.md) / [tuple](tuple.md)
- [オーバーロードの規則](../uefn/01_VerseLanguage/OverloadRules.md)
