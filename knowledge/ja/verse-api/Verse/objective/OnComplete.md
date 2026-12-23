# objective.OnComplete

> 要約: この目標が完了した後に呼ばれる。複数回呼ばれることがある。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Called after this objective is complete, possibly more than once.
OnComplete<native><native_callable><protected>(Reason:complete_objective_reason)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate → Complete(fail) で OnComplete の理由と State` → `log=[OnActivate(state=Active),OnComplete(fail,state=Complete)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

oncomplete_example := class(objective):
    # 完了後に呼ばれる。複数回呼ばれることがある
    OnComplete<override>(Reason:complete_objective_reason)<transacts>:void =
        if (succeed_objective_reason[Reason]):
            Print("objective succeeded")
        else:
            Print("objective failed")
```
