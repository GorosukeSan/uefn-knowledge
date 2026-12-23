# WebAPI.MakeClient

> 要約: `ClientId` から WebAPI の `client` を作って返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/WebAPI`

## 宣言
```verse
MakeClient<native><public>(ClientId:client_id)<converges>:client
```

## 性質（宣言から）
- `<converges>`: 必ず終わる純粋な計算

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `自作の client_id 派生で MakeClient` → `made client`

## 例
```verse
using { /UnrealEngine.com/WebAPI }
using { /Verse.org/Simulation }

Open(Id:client_id):client =
    MakeClient(Id)
```
