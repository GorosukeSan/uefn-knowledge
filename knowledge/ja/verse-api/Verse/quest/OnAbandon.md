# quest.OnAbandon

> 要約: 参加者がこのクエストを放棄したときに呼ばれる。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Called when a participant abandons this quest.
OnAbandon<native><native_callable><protected>(Participant:quest_participant, Info:quest_participant_info)<transacts>:void
```

## 性質（宣言から）
- `<transacts>`: 失敗コンテキストで呼ぶと、失敗時に副作用が巻き戻される
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）
- `<protected>`: 派生クラスの中からだけ呼べる

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Join → Abandon で呼ばれる順` → `log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin,C.OnAbandon,P.OnAbandon(c=1o=1r=1),Q.OnAbandon(c=1o=1r=1)] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`
