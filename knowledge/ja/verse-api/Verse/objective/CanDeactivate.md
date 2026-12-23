# objective.CanDeactivate

> 要約: この目標を無効化してよいときに成功する。既定では成功する。エラーを返すと拒否になる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Succeeds if this objective may be deactivated; the default succeeds.
# Veto by returning errors.
CanDeactivate<native><native_callable><public>()<reads>:result(void, []objective_error)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate 後、既定の CanDeactivate → 拒否に上書きして Deactivate` → `default=ok deactivate=error(2;) state=Active log=[OnActivate(state=Active)]`

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

sticky_error := class(objective_error){}

candeactivate_example := class(objective):
    Veto:sticky_error = sticky_error{}

    # 一度始めたら止められない
    CanDeactivate<override>()<reads>:result(void, []objective_error) =
        MakeError(array{Veto})
```
