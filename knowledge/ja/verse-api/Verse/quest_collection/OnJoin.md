# quest_collection.OnJoin

> 要約: このコレクション内のクエストに参加者が参加したときに呼ばれる。`SetCollection` でクエストが移されてきたときは呼ばれない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Called when a participant joins a quest in this collection.
# Not called when `SetCollection` moves a quest in.
OnJoin<native><native_callable><protected>(Membership:quest_membership)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `同じ collection の 2 つの quest に Join` → `log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,Q2.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin] coll.quests=2(this=1) coll.participants=1(this=2) ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## 仕様（宣言）
- 実機の記録: quest → participant の後、最後に呼ばれる。同じ collection の別の quest に入っても 1 回ごとに呼ばれる（2 回）。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onjoin_example := class(quest_collection):
    OnJoin<override>(Membership:quest_membership)<transacts>:void =
        Print("joined in collection")
```
