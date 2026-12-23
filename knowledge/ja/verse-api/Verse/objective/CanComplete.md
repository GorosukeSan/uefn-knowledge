# objective.CanComplete

> 要約: `Reason` でこの目標を完了してよいときに成功する。既定では成功する。エラーを返すと拒否になる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Succeeds if this objective may be completed for `Reason`; the default succeeds.
# Veto by returning errors.
CanComplete<native><native_callable><public>(Reason:complete_objective_reason)<reads>:result(void, []objective_error)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate 後、既定の CanComplete → 拒否に上書きして Complete` → `default=ok complete=error(3;) state=Active log=[OnActivate(state=Active)] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

blocked_error := class(objective_error){}

cancomplete_example := class(objective):
    Veto:blocked_error = blocked_error{}

    # 成功で完了するときだけ許可する
    CanComplete<override>(Reason:complete_objective_reason)<reads>:result(void, []objective_error) =
        if (succeed_objective_reason[Reason]):
            MakeSuccess()
        else:
            MakeError(array{Veto})
```
