# execution_listenable.Await

> 要約: 次の TickEvents の段階まで待ち、DeltaTime を返す。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Suspends the current task until resumed by a matching call to `signalable.Signal`. Returns the event `payload`.
Await<native><override>()<suspends>:float
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `OnSimulate で TickEvents.PrePhysics.Await() の戻り値` → `awaitDelta=0.033396`
