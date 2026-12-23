# quest_participant.OnJoin

> 要約: この参加者が `Quest` に参加した後に呼ばれる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Called after this participant has joined `Quest`.
OnJoin<native><native_callable><protected>(Quest:quest, Info:quest_participant_info)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Contribute=false で Q に、既定で Q2 に Join` → `log=[Q.OnJoin(c=0o=1r=1),P.OnJoin(c=0o=1r=1),C.OnJoin,Q2.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## 仕様（宣言）
- 実機の記録: Join すると呼ばれる順は quest → participant → collection。

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

onjoin_example := class(quest_participant):
    OnJoin<override>(Quest:quest, Info:quest_participant_info)<transacts>:void =
        Print("joined quest")
```
