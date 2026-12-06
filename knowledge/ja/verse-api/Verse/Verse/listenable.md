# Verse.listenable

> 要約: payload のない listenable（listenable(tuple()) の別名）。Await と Subscribe の両方ができる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# A parameterless interface combining `awaitable` and `subscribable`.
listenable<public>() := listenable(tuple())
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `event(){} を listenable() として Subscribe と Await → Signal()` → `awaited subscribedCount=0`（予想 `awaited subscribedCount=1` と違う）
