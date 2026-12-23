# basic_quest.OnComplete

> 要約: このクエストが完了したときに呼ばれる。`succeed_objective_reason` の場合にだけ `Rewards` を付与する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Called when this quest completes; grants `Rewards` only for a `succeed_objective_reason`.
OnComplete<override><native><native_callable>(Reason:(/Verse.org:)Progression.complete_objective_reason)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Join した後で progress を 3（目標）にする → 自動で完了し reward が配られるか` → `granted=1 calls=1 log=[activate,join,complete(succeed)]`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

oncomplete_example := class<abstract>(basic_quest):
    OnComplete<override>(Reason:complete_objective_reason)<transacts>:void =
        (super:)OnComplete(Reason)
        Print("quest complete")
```
