# Verse.listenable

> 要約: payload のない listenable（`listenable(tuple())` の別名）。`Await` と `Subscribe` の両方ができ、`Signal` は持たない。`event` が実装しているので、`event` を `listenable` として公開すると読み取り専用の窓口になる。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# A parameterless interface combining `awaitable` and `subscribable`.
listenable<public>() := listenable(tuple())
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 再現せず（取り直しでは `awaited count=1`）: `event(){} を listenable() として Subscribe と Await → Signal()` → `awaited subscribedCount=0`（予想 `awaited subscribedCount=1` と違う）

## 例
```verse
using { /Verse.org/Concurrency }
WaitOnce(L:listenable())<suspends>:void =
    L.Await()
```
