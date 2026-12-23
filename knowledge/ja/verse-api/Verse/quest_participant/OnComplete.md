# quest_participant.OnComplete

> 要約: この参加者のいるクエストが完了した後に呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Called after a quest this participant is in has completed.
OnComplete<native><native_callable><protected>(Quest:quest, Info:quest_participant_info, Reason:complete_objective_reason)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `参加者 2 人で Activate → Complete(succeed)` → `log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,Q.OnComplete(succeed),P.OnComplete(succeed),P.OnComplete(succeed),C.OnComplete(succeed)] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## 仕様（宣言）
- 実機の記録: 同じ quest に参加者 2 人が入っていると、参加者ごとに 1 回ずつ（計 2 回）呼ばれ、その後に collection の `OnComplete` が 1 回（`Q.OnComplete, P, P, C.OnComplete`）。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

oncomplete_example := class(quest_participant):
    OnComplete<override>(Quest:quest, Info:quest_participant_info, Reason:complete_objective_reason)<transacts>:void =
        Print("quest completed")
```
