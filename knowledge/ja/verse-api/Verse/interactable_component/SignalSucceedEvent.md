# interactable_component.SignalSucceedEvent

> 要約: SucceededEvent を送る（派生クラスから呼ぶ）。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Fires the SucceededEvent event.
SignalSucceedEvent<native><protected>(Agent:agent)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `OnStarted の中で SignalStartEvent → SignalSucceedEvent` → `start=ok calls=1 started=1 succeeded=1 canceled=0`

## 仕様
- `OnStarted` の中で `SignalStartEvent` に続けて呼ぶと、StartedEvent 1 回・SucceededEvent 1 回が出る（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

my_interactable := class<final_super>(interactable_component):
    OnStarted<override>(Agent:agent)<transacts><decides>:void =
        SignalStartEvent(Agent)
        SignalSucceedEvent(Agent)
```
