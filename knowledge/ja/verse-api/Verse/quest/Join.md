# quest.Join

> 要約: `Participant` を `Info` つきでこのクエストに加え、新しい `quest_membership` を返す。拒否された場合はエラーを返し、`CanJoin` が拒否したときはその側のエラーを返す。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Adds `Participant` with `Info` to this quest and returns the new membership; a refusal returns an error, and a `CanJoin` veto returns that guard's own errors.
(/Verse.org/Progression/quest:)Join<native><final><public>(Participant:quest_participant, Info:quest_participant_info)<transacts>:result(quest_membership, []quest_error)
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- `<final>`: 派生で上書きできない

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `未開始の quest に同じ参加者で Join を 2 回 → result・collection の中身・呼ばれた関数・イベント` → `first=ok(c=1o=1r=1) second=error(engine;) coll.quests=1(this=1) coll.participants=1(this=1) log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`
- 片側だけ確認（v44.00 実機）: `Activate → Join → Complete → 別の参加者で Join` → `activate=ok join=ok(c=1o=1r=1) complete=ok joinAfterComplete=error(engine;) log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,Q.OnComplete(succeed),P.OnComplete(succeed),C.OnComplete(succeed)]`

## 仕様（宣言）
- 実機の記録: 同じ参加者で 2 回 Join すると 2 回目は engine 側のエラー。Complete 済みの quest へは別の参加者でも Join できない。参加情報の `Contribute`・`Observe`・`Receive` は既定どおり `true` のまま membership に入る（`c=1o=1r=1`）。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

JoinAs(Q:quest, Ag:agent)<transacts>:void =
    Pt := agent_quest_participant{Agent := Ag}
    R := Q.Join(Pt, quest_participant_info{})
    if (M := R.GetSuccess[]):
        Print("joined")
```
