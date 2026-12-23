# quest_collection.OnAbandon

> 要約: このコレクション内のクエストを参加者が放棄したときに呼ばれる。`SetCollection` でクエストが外へ移されたときは呼ばれない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Called when a participant abandons a quest in this collection.
# Not called when `SetCollection` moves a quest out.
OnAbandon<native><native_callable><protected>(Membership:quest_membership)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Join → Abandon で collection の OnAbandon` → `log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,C.OnAbandon,P.OnAbandon(c=1o=1r=1),Q.OnAbandon(c=1o=1r=1)] coll.quests=1(this=0) coll.participants=0(this=-1) ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## 仕様（宣言）
- 実機の記録: Abandon では collection が最初に呼ばれ、その後 participant、quest の順。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onabandon_example := class(quest_collection):
    OnAbandon<override>(Membership:quest_membership)<transacts>:void =
        Print("abandoned in collection")
```
