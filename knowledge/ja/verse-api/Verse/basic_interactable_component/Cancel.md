# basic_interactable_component.Cancel

> 要約: インタラクト中の agent を取り消す（CanceledEvent）。インタラクト中でなければ失敗。v43.12 の実機では、Verse の `Start[]` がその場で成功まで進むため「インタラクト中」の状態を作れず、Cancel[] は常に失敗した。プレイヤーが長押ししている最中の挙動は未検証。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/SceneGraph`

## 宣言
```verse
# Attempt to cancel an interaction. Fails if the supplied agent is not currently interacting with the component.
Cancel<native><public>(Agent:agent)<transacts><decides>:void
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Start 前 / Start 後に Cancel[]` → `beforeStart=fail afterStart=fail`
- 片側だけ確認（v44.00 実機）: `長押し 5 秒で、Start 前と長押し中に Cancel[]` → `beforeStart=fail duringHold=fail interacting=0 started=1 succeeded=1 canceled=0`

## 仕様
- Verse の `Start[]` は成功まで即進んで `InteractingAgents` に残らないので、v44.00 の実機では `Cancel[]` は Start の前・後・長押し設定中のどれでも失敗した（UEFN 実機の記録）。プレイヤーが実際に長押ししている最中の挙動は未確認。

## 例
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# インタラクト中の agent を全員取り消す
CancelAll(C:basic_interactable_component)<transacts>:void =
    for (A : C.InteractingAgents):
        if (C.Cancel[A]) {}
```
