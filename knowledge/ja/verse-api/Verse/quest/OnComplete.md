# quest.OnComplete

> 要約: このクエストが完了したときに呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Called when this quest completes.
OnComplete<override><native><native_callable>(Reason:complete_objective_reason)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate → Join → Complete(succeed) を 2 回 → 呼ばれる順・イベント` → `complete=ok again=error coll.quests=1(this=1) coll.participants=1(this=1) log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,Q.OnComplete(succeed),P.OnComplete(succeed),C.OnComplete(succeed)] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## 仕様（宣言）
- 実機の記録: 完了すると呼ばれる順は quest → participant → collection。2 回目の `Complete` はエラー結果。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

oncomplete_example := class(quest):
    OnComplete<override>(Reason:complete_objective_reason)<transacts>:void =
        (super:)OnComplete(Reason)
        Print("quest completed")
```
