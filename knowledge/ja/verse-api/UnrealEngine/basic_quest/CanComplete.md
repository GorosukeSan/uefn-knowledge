# basic_quest.CanComplete

> 要約: このクエストを完了できるなら成功する。クエスト自身のエラーと、内側の `Objective` の `CanComplete` のエラーを連結して返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Succeeds if this quest may be completed: this quest's own errors concatenated with the inner `Objective`'s `CanComplete` errors.
CanComplete<override><native><native_callable>(Reason:(/Verse.org:)Progression.complete_objective_reason)<reads>:result(void, [](/Verse.org:)Progression.objective_error)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- 基底の関数の上書き
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate の前と後の CanComplete(succeed)` → `beforeActivate=ok active=ok`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

cancomplete_example := class<abstract>(basic_quest):
    CanComplete<override>(Reason:complete_objective_reason)<reads>:result(void, []objective_error) =
        (super:)CanComplete(Reason)
```
