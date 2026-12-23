# quest_participant.OnAbandon

> 要約: この参加者が `Quest` を放棄するときに、メンバーシップが外れる前に呼ばれる。`Info` は外れるメンバーシップが持っていた参加情報。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Called as this participant abandons `Quest`, before the membership is removed; `Info` is the participation the dropped membership held.
OnAbandon<native><native_callable><protected>(Quest:quest, Info:quest_participant_info)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Receive=false で Join → Abandon` → `log=[Q.OnJoin(c=1o=1r=0),P.OnJoin(c=1o=1r=0),C.OnJoin,C.OnAbandon,P.OnAbandon(c=1o=1r=0),Q.OnAbandon(c=1o=1r=0)] coll.quests=1(this=0) coll.participants=0(this=-1)`

## 仕様（宣言）
- digest の `OnAbandon`: membership が外れる前に呼ばれる（`OnJoin` は加わった後）。実機の順は collection → participant → quest。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onabandon_example := class(quest_participant):
    OnAbandon<override>(Quest:quest, Info:quest_participant_info)<transacts>:void =
        Print("leaving quest")
```
