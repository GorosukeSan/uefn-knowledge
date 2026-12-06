# event.Signal

> 要約: event を発火し、Await している全員と Subscribe した関数に値を渡す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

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
