# task.Await

> 要約: spawn した処理が終わるまで待ち、その戻り値を返す。終わった後に呼ぶとすぐ値を返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Concurrency`

## 宣言
```verse
Await<native><override>()<suspends>:t
```

## 性質（宣言から）
- 非同期（`<suspends>` の文脈か `spawn` で呼ぶ）
- 基底の関数の上書き

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `0.2 秒後に 7 を返す spawn を Await → もう一度 Await` → `await=7 awaitAgain=7`
- 片側だけ確認（v44.00 実機）: `Await を race で 0.1 秒で打ち切った後、その task をもう一度 Await` → `raceLost=timeout stillDone=3`

## 注意点
- 取り消し（`Cancel`）はユーザーのコードからは呼べない（[README](README.md)）。`Await` する側を打ち切るときは `race` を使い、`race` で負けた `Await` の後でも task の値は変わらない（UEFN 実機）。

## 例
```verse
using { /Verse.org/Concurrency }
Quick(T:task(int))<suspends>:int = T.Await()
```
