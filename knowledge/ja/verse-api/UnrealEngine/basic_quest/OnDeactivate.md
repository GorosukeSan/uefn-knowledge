# basic_quest.OnDeactivate

> 要約: このクエストが無効化されたときに呼ばれ、それを `Objective` へ伝える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Called when this quest deactivates; propagates to the `Objective`.
OnDeactivate<override><native><native_callable>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate → Deactivate` → `deactivate=ok log=[activate,deactivate]`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

ondeactivate_example := class<abstract>(basic_quest):
    OnDeactivate<override>()<transacts>:void =
        (super:)OnDeactivate()
        Print("quest inactive")
```
