# quest.SetCollection

> 要約: このクエストとそのメンバーシップを `InCollection` へ移す。`JoinEvent` や `AbandonEvent` は発火しない。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Moves this quest and its memberships into `InCollection`; no `JoinEvent` or `AbandonEvent` fires.
SetCollection<native><final><public>(InCollection:quest_collection)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Join 後に SetCollection(C2) → 新旧 collection の中身・呼ばれた関数` → `collection=C2 old:coll.quests=0(this=-1) coll.participants=0(this=-1) new:coll.quests=1(this=1) coll.participants=1(this=1) log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## 仕様（宣言）
- 実機の記録: Join 後に `SetCollection(C2)` すると、新旧どちらの collection でも `OnJoin` / `OnAbandon` は呼ばれず、旧 collection の `Quests`・`Participants` は 0、新しい collection には移る。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Move(Q:quest, Target:quest_collection)<transacts>:void =
    # JoinEvent・AbandonEvent は発火しない
    Q.SetCollection(Target)
```
