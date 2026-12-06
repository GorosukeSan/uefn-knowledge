# awaitable.Await

> 要約: 結果が出るまで待ち、payload を返す。event なら次の Signal、task なら終わるまで（終わっていればすぐ）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Concurrency`

## 宣言
```verse
# Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
Await<public>()<suspends>:payload
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `awaitable(int) として event を Await` → `eventViaAwaitable=11`
- 片側だけ確認（v44.00 実機）: `spawn したタスク（0.1 秒後に 42）を awaitable(int) で Await → 終わった後にもう一度 Await` → `first=42 againAfterDone=42`
