# WebAPI（モジュール）

> 要約: 島から自分たちのサーバーへ問い合わせるためのモジュールです。使えるのは、Epicから許可を受けた開発者だけです。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/WebAPI`

## 使い方
`client_id`を継承したクラスを1つ作り、`MakeClient`に渡します。サーバー側では、このクラスのVerseパスを、つなぐ先を決めるキーとして登録します。

次の例は、お知らせの文章を取りに行きます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/WebAPI }

news_client_id<internal> := class<final><computes>(client_id){}

# 本文が返ってこなければ false
FetchNews()<suspends>:?string =
    Client := MakeClient(news_client_id{})
    Response := Client.Get("/news")
    if (Body := body_response[Response]):
        option{Body.GetBody()}
    else:
        false
```

`client_id`のクラスは、必ず`<internal>`にします。名前がそのままサーバーへつなぐためのキーになるので、`<public>`にしてはいけません。

## 動きと注意点
登録していない`client_id`でも、`MakeClient`と`Get`はエラーになりませんでした。返ってきた`response`に本文が無いだけです（v44.00）。つながらないときは、まず`body_response`への型変換が成功しているかを見ます。

## 関数
| 関数 | 説明 |
| --- | --- |
| `MakeClient` | `client_id`から、問い合わせに使う[client](../client/README.md)を作る |

## 関連
- [client](../client/README.md)
- [body_response](../body_response/README.md)
- [JSON](../JSON/README.md)
