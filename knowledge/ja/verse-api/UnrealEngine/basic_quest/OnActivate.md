# basic_quest.OnActivate

> 要約: このクエストが有効化されたときに呼ばれ、有効化を `Objective` へ伝える。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/UnrealEngine.com/Progression`

## 宣言
```verse
# Called when this quest activates; propagates the activation to the `Objective`.
OnActivate<override><native><native_callable>()<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- 基底の関数の上書き
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Activate → objective の State` → `activate=ok objState=Active log=[activate]`

## 例
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onactivate_example := class<abstract>(basic_quest):
    OnActivate<override>()<transacts>:void =
        (super:)OnActivate()
        Print("quest active")
```
