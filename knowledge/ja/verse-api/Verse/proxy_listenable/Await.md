# proxy_listenable.Await

> 要約: 元の listenable の次の Signal まで待ち、payload を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Await the signal of the underlying listenable.Identical in behavior to awaiting the underlying listenable directly if it were accessible.
Await<override>()<suspends>:payload = external {}
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `proxy を Await 中に元の event で Signal(8)` → `await=8`

## 例
```verse
using { /Verse.org/Simulation }

WaitOnce(Source:proxy_listenable(int))<suspends>:int =
    Source.Await()
```
