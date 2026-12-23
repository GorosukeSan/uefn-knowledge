# event.Await

> 要約: 次の Signal まで待ち、その値を返す。Signal 前に Await を始めていないと受け取れない。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Suspends the current task until another task calls `Signal`.
# If called during another invocation of `Signal`, the the task will still suspend and resume during the next call to `Signal`.
Await<native><override>()<suspends>:t
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Await 開始前の Signal(1) と開始後の Signal(2)` → `beforeWait=7 after=2`
- 確認済み（v44.00 実機、Await した側と Subscribe した側の両方の記録・購読を Cancel した後に届かないこと）: `event(int) を 2 つの Await と 1 つの Subscribe で待ち、Signal の数・購読の Cancel・proxy_listenable 経由の受信を数える` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## 例
```verse
WaitTwice(E:event(int))<suspends>:int =
    A := E.Await()
    B := E.Await()
    A + B
```
