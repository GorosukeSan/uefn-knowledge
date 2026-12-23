# objective.Complete

> 要約: `Reason` でこの目標が完了したと報告する。型が報告を拒むときはエラーを返し、それ以外では `CanComplete` が返したエラーを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Reports this objective as complete for `Reason`; returns an error when its type refuses the report, otherwise the errors `CanComplete` returned.
Complete<native><final><public>(Reason:complete_objective_reason)<transacts>:result(void, []objective_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `未開始のまま Complete(succeed)` → `whileInactive=ok state=Complete log=[OnComplete(succeed,state=Complete)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`
- 片側だけ確認（v44.00 実機）: `Activate → Complete(succeed) → もう一度 Complete(fail)` → `first=ok state=Complete second=ok stateAfter2=Complete log=[OnActivate(state=Active),OnComplete(succeed,state=Complete),OnComplete(fail,state=Complete)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## 例
```verse
using { /Verse.org/Progression }
Finish(O:objective)<transacts>:void =
    O.Complete(succeed_objective_reason{})
```
