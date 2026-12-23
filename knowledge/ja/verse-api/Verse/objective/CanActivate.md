# objective.CanActivate

> 要約: この目標を有効化してよいときに成功する。既定では成功する。エラーを返すと拒否（拒否権）になる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Succeeds if this objective may be activated; the default succeeds.
# Veto by returning errors.
CanActivate<native><native_callable><public>()<reads>:result(void, []objective_error)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定の CanActivate → 拒否するように上書きして Activate` → `default=ok vetoed=error(1;) activate=error(1;) state=Inactive log=[] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

locked_error := class(objective_error){}

canactivate_example := class(objective):
    Veto:locked_error = locked_error{}
    var Unlocked:logic = false

    # 解除されるまで開始を拒否する
    CanActivate<override>()<reads>:result(void, []objective_error) =
        if (Unlocked?):
            MakeSuccess()
        else:
            MakeError(array{Veto})

TryStart(O:objective)<transacts>:void =
    if (O.CanActivate().GetSuccess[]):
        O.Activate()
```
