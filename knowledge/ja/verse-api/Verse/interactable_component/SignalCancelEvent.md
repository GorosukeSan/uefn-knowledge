# interactable_component.SignalCancelEvent

> 要約: CanceledEvent を送る（派生クラスから呼ぶ）。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Fires the CanceledEvent event.
SignalCancelEvent<native><protected>(Agent:agent)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- v44.00: `OnStarted の中で SignalStartEvent → SignalCancelEvent` → `start=ok calls=1 started=1 succeeded=0 canceled=1`

## 仕様
- `OnStarted` の中で `SignalStartEvent` → `SignalCancelEvent` と呼ぶと、StartedEvent 1 回・CanceledEvent 1 回（SucceededEvent は 0 回）が出る（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_interactable := class<final_super>(interactable_component):
    OnStarted<override>(Agent:agent)<transacts><decides>:void =
        SignalStartEvent(Agent)
        SignalCancelEvent(Agent)
```
