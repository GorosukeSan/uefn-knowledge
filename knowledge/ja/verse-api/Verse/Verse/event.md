# Verse.event

> 要約: payload のない event（`event(tuple())` の別名）。`Signal()` で `Await` 中のタスクを再開し、`Subscribe` の関数を呼ぶ。Await 中のタスクが先に（待ち始めた順に）再開され、そのあとで購読コールバックが呼ばれる。コールバックの順序は `Signal` のたびにランダム。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# A *recurring*, successively signaled event allowing a simple mechanism to coordinate between concurrent tasks.
event<public>() := event(tuple())
```

## 性質（宣言から）
- 効果指定なし（既定の `<no_rollback>`: 失敗コンテキストでは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `event(){} を Subscribe → Signal 2 回 → Cancel → Signal` → `count=2`

## UEFN 実機（VerseVM、v44.00）
- 購読 A・B・C に 6 回 `Signal` すると、回ごとに順番が変わった（`ACB`、`ABC`、`BCA`、`BCA`、`BAC`、`BAC`）。UEFN でもコールバックの順は決まっていない。

## 例
```verse
using { /Verse.org/Concurrency }
Notifier := class:
    Done:event() = event(){}
    Wait()<suspends>:void =
        Done.Await()
```
