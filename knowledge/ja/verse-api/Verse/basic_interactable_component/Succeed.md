# basic_interactable_component.Succeed

> 要約: インタラクト中の agent を成功で終わらせる（SucceededEvent）。インタラクト中でなければ失敗。v43.12 の実機では、Verse の `Start[]` がその場で成功まで進むため、Verse だけでは「インタラクト中」の状態を作れず、Succeed[] は常に失敗した。プレイヤーが実際に長押ししている最中の挙動は未検証。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Attempt to succeed at an interaction. Success will also happen automatically after InteractDuration has elapsed after starting an interaction. Fails if the supplied agent is not currently interacting with the component.
Succeed<native><public>(Agent:agent)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start 前 / Start 後に Succeed[]` → `beforeStart=fail afterStart=fail interacting=0`
- 片側だけ確認（v44.00 実機）: `長押し 5 秒で、Start 前と長押し中に Succeed[]` → `beforeStart=fail duringHold=fail interacting=0 started=1 succeeded=1 canceled=0`

## 仕様
- Verse の `Start[]` は成功まで即進んで `InteractingAgents` に残らないので、実機では `Succeed[]` は Start の前・後・長押し設定中のどれでも失敗する（UEFN 実機の記録）。
- `fort_item_pickup_interactable_component` でも Verse から `Succeed[P]` は失敗し、拾われない（UEFN 実機の記録）。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# インタラクト中の全員を成功にする
SucceedAll(C:basic_interactable_component)<transacts>:void =
    for (A : C.InteractingAgents):
        if (C.Succeed[A]) {}
```
