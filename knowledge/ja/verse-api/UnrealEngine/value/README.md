# value
> 要約: [JSON](../JSON/README.md)の`Parse`で読んだ値です。中身が何なのかを決めて、`As…`の関数で取り出します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/JSON`

## 使いどころ
JSONの値は、数、文字列、配列、オブジェクトのどれでもありえます。`value`のままでは使えないので、期待する種類の関数を呼びます。種類が違えば失敗するため、取り出しと検査が1回で済みます。

## 使い方
無ければデフォルト値を使う読み方です。項目が多いときは、このような関数を用意しておくと呼ぶ側が短くなります。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/JSON }

ReadFloat(Fields:[string]value, Key:string, Default:float)<transacts>:float =
    if (Number := Fields[Key].AsFloat[]):
        Number
    else:
        Default

ReadFlag(Fields:[string]value, Key:string)<transacts><decides>:void =
    Fields[Key].AsInt[] = 1
```

`AsObject`は`[string]value`の`map`、`AsArray`は`[]value`を返します。中の値も`value`なので、同じ関数で続けて取り出します。

## 数の読み方
v44.00では、次のように読めました。

| JSONの値 | `AsInt` | `AsFloat` |
| --- | --- | --- |
| `1` | 1 | 1.0 |
| `2.5` | 2（小数は切り捨て） | 2.5 |
| `1e3` | 1000 | — |
| `"3"` | 失敗 | 失敗 |

注意したいのは2行目です。`AsInt`は小数でも失敗せず、小数点以下を切り捨てます。小数を書いてほしくない項目は、`AsFloat`で読んで整数かを確かめます。

## 動きと注意点
`true`と`false`を取り出す関数はありません。`true`は`AsInt`でも失敗します（v44.00）。JSONの側で`0`と`1`にしておき、`AsInt[] = 1`のように調べます。

`AsString`は、`\n`や`\u3042`のような書き方を普通の文字に直して返します。

`AsNull`は、値が`null`のときに成功します。項目そのものが無い場合は、その前の`Fields["名前"]`が失敗します。

## 宣言
```verse
value<native><public> := class:
    # Retrieve an object value or fail if value is not a json object
    AsObject<native><public>()<transacts><decides>:[string]value

    # Retrieve an array value or fail if value is not a json array
    AsArray<native><public>()<transacts><decides>:[]value

    # Retrieve an integer value or fail if value is not a json number
    AsInt<native><public>()<transacts><decides>:int

    # Retrieve a float value or fail if value is not a json number
    AsFloat<native><public>()<transacts><decides>:float

    # Retrieve an object value or fail if value is not a string
    AsString<native><public>()<transacts><decides>:string

    # Retrieve an object value or fail if value is not null
    AsNull<native><public>()<transacts><decides>:void
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `AsObject` | 名前から値を引く`map`として返す。 |
| `AsArray` | 配列として返す。 |
| `AsInt` | 整数として返す。小数は切り捨てる。 |
| `AsFloat` | 小数として返す。整数で書いてあっても読める。 |
| `AsString` | 文字列として返す。 |
| `AsNull` | `null`なら成功する。 |

## 関連
- [JSON](../JSON/README.md)
- [データ駆動の設定](../../../uefn/02_SceneGraphDesign/DataDrivenSettings.md)
