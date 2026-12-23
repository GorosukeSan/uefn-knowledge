# quest_collection.OnComplete

> 要約: このコレクション内のクエストが完了したときに一度呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Called once when a quest in this collection completes.
OnComplete<native><native_callable><protected>(Quest:quest, Reason:complete_objective_reason)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `参加者なしで Activate → Complete(fail)` → `noParticipant log=[Q.OnComplete(fail),C.OnComplete(fail)] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## 仕様（宣言）
- 実機の記録: 参加者がいなくても完了で呼ばれ（`Q.OnComplete(fail),C.OnComplete(fail)`）、参加者がいる quest では最後に 1 回だけ。理由は `fail_objective_reason` でも渡される。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

oncomplete_example := class(quest_collection):
    OnComplete<override>(Quest:quest, Reason:complete_objective_reason)<transacts>:void =
        Print("quest in collection completed")
```
