# client

> 要約: 自分たちのサーバーへ問い合わせるための窓口です。[WebAPI](../WebAPI/README.md)の`MakeClient`で作ります。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/WebAPI`

## 使い方
`Get`にパスを渡すと、返事が来るまで待ちます。次の例は、5秒たっても返事が無ければ、あきらめて先へ進みます。

（型チェック済み・v44.10）
```verse
using { /UnrealEngine.com/WebAPI }
using { /Verse.org/Simulation }

event_client_id<internal> := class<final><computes>(client_id){}

FetchEventText()<suspends>:?string =
    Client := MakeClient(event_client_id{})
    race:
        block:
            Response := Client.Get("/event")
            if (Body := body_response[Response]):
                option{Body.GetBody()}
            else:
                false
        block:
            Sleep(5.0)
            false
```

`client`という型の名前は自分のコードに書けないので、変数で受けるときは型を省略します。サーバーが止まっていても遊べるように、返事が無かったときの内容を決めておくと安心です。

## 宣言
```verse
client<native><public> := class<final><computes><internal>:
    Get<native><public>(Path:string)<suspends>:response
```

## 関数
| 関数 | 説明 |
| --- | --- |
| `Get` | パスへGETで問い合わせて、返事を待つ |

## 関連
- [WebAPI](../WebAPI/README.md)
- [body_response](../body_response/README.md)
