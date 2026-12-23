# quest.CanJoin

> 要約: `Participant` が `Info` でこのクエストに参加してよいときに成功する。既定では成功し、エラーを返すと拒否になる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Succeeds if `Participant` may join this quest under `Info`; the default succeeds.
# Veto by returning errors.
CanJoin<native><native_callable><public>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `既定の CanJoin → 拒否に上書きして Join` → `default=ok join=error(1;) coll.quests=1(this=0) coll.participants=0(this=-1) log=[] ev quest(j0a0) coll(j0a0c0) part(j0a0c0)`

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

full_error := class(quest_error){}

canjoin_example := class(quest):
    Veto:full_error = full_error{}

    # 参加できるのは Contribute が true の参加者だけ
    CanJoin<override>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error) =
        if (Info.Contribute?):
            MakeSuccess()
        else:
            MakeError(array{Veto})
```
