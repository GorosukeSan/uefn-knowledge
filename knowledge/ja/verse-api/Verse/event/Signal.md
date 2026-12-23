# event.Signal

> 要約: event を発火し、Await している全員と Subscribe した関数に値を渡す。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Concurrently resumes the tasks that were suspended by `Await` calls before this call to `Signal`.
# 
# Tasks are resumed in the order they were suspended. Each task will perform as much work as it can until it encounters a blocking call, whereupon it will transfer control to the next suspended task.
Signal<native><override>(Val:t):void
```

## 性質（宣言から）
- 基底の関数の上書き
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `event(int) を spawn した Await と Subscribe があるときに Signal(7)` → `awaited=7 subscribed=1`
- 確認済み（v44.00 実機、Await した側と Subscribe した側の両方の記録・購読を Cancel した後に届かないこと）: `event(int) を 2 つの Await と 1 つの Subscribe で待ち、Signal の数・購読の Cancel・proxy_listenable 経由の受信を数える` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## 例
```verse
Finish(Notify:event()):void = Notify.Signal()
Fire(S:signalable(int)):void = S.Signal(1)
```
