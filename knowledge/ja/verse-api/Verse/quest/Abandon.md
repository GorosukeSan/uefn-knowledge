# quest.Abandon

> 要約: `Participant` をこのクエストから外す。拒否された場合はエラーを返し、`CanAbandon` が拒否したときはその側のエラーを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Removes `Participant` from this quest; a refusal returns an error, and a `CanAbandon` veto returns that guard's own errors.
Abandon<native><final><public>(Participant:quest_participant)<transacts>:result(void, []quest_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `未参加で Abandon → Join → Abandon を 2 回` → `notJoined=error(engine;) afterJoin=ok again=error(engine;) coll.quests=1(this=0) coll.participants=0(this=-1) log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,C.OnAbandon,P.OnAbandon(c=1o=1r=1),Q.OnAbandon(c=1o=1r=1)] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## 仕様（宣言）
- 実機の記録: 参加者が Abandon すると collection の `Participants` からはキーごと消える（`coll.participants=0(this=-1)`）が、`Quests` には quest のキーが残り中身だけ空になる（`coll.quests=1(this=0)`）。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Leave(Q:quest, Ag:agent)<transacts>:void =
    Pt := agent_quest_participant{Agent := Ag}
    R := Q.Abandon(Pt)
    if (R.GetSuccess[]):
        Print("abandoned")
    else:
        Print("refused")
```
