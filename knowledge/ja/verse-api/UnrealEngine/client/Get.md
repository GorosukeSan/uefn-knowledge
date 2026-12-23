# client.Get

> 要約: `Path` に対して GET リクエストを送り、`response` を返す。待機する（`<suspends>`）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/WebAPI`

## 宣言
```verse
Get<native><public>(Path:string)<suspends>:response
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `登録していない client_id の client で Get("/")（1 秒まで待つ）` → `response body=not body_response`

## 例
```verse
using { /UnrealEngine.com/WebAPI }
using { /Verse.org/Simulation }

Fetch(Api:client)<suspends>:void =
    Response := Api.Get("/status")
    if (Body := body_response[Response]):
        Print(Body.GetBody())
```
