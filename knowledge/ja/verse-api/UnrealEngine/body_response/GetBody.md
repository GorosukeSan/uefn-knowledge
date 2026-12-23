# body_response.GetBody

> 要約: 本文を `string` として返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/WebAPI`

## 宣言
```verse
GetBody<native><public>()<computes>:string
```

## 性質（宣言から）
- `<computes>`: 純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Get("") の response を body_response にして GetBody（1 秒まで待つ）` → `not body_response`

## 例
```verse
using { /UnrealEngine.com/WebAPI }
using { /Verse.org/Simulation }

ReadBody(Response:body_response)<computes>:string =
    Response.GetBody()
```
