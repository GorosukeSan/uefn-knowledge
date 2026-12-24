# fail_objective_reason
> 要約: もう達成できなくなって終わった、という理由です。時間切れや全滅のときに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
[objective](../objective/README.md)や[quest](../quest/README.md)の`Complete`に渡します。`Fail`のような関数は無く、失敗も「この理由での完了」として扱います。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

# 制限時間が過ぎても終わっていなければ、失敗で終える
FailAfter(Goal:objective, Seconds:float)<suspends>:void =
    race:
        Goal.CompleteEvent.Await()
        block:
            Sleep(Seconds)
            if (Goal.State <> objective_state.Complete):
                Goal.Complete(fail_objective_reason{})
```

状態は成功のときと同じ`Complete`になります。`basic_quest`では、この理由で終わると報酬が配られません。負け方を分けたいときは、このクラスを継承します。

## 宣言
```verse
# The objective's work can no longer be accomplished.
fail_objective_reason<native><public> := class(complete_objective_reason):
```

## 関連
- [complete_objective_reason](../complete_objective_reason/README.md)
- [succeed_objective_reason](../succeed_objective_reason/README.md)
