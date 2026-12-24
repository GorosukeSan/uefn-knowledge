# body_response

> 要約: サーバーから届いた返事のうち、本文があるものです。`GetBody()`で中の文字列を取り出します。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/WebAPI`

## 使い方
[client](../client/README.md)の`Get`は、親の型の`response`を返します。`body_response[…]`で型変換して、成功したときだけ本文があります。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/WebAPI }

shop_client_id<internal> := class<final><computes>(client_id){}

# 返事が無いときに使う文を渡しておく
FetchOr(Path:string, Fallback:string)<suspends>:string =
    Client := MakeClient(shop_client_id{})
    Response := Client.Get(Path)
    if (Body := body_response[Response]):
        Body.GetBody()
    else:
        Fallback
```

本文は、ただの`string`です。サーバーがJSONを返すなら、[JSON](../JSON/README.md)の`Parse`で読み取ります。

## 宣言
```verse
body_response<native><public> := class<internal>(response):
    GetBody<native><public>()<computes>:string
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `GetBody` | 本文を`string`で返す |

## 関連
- [WebAPI](../WebAPI/README.md)
- [client](../client/README.md)
- [JSON](../JSON/README.md)
