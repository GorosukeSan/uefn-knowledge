# quest.CanAbandon

> 要約: `Participant` がこのクエストを放棄してよいときに成功する。`Info` は外れるメンバーシップが持っていた参加情報。既定では成功し、エラーを返すと拒否になる。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Progression`

## 宣言
```verse
# Succeeds if `Participant` may abandon this quest; `Info` is the participation the dropped membership held, and the default succeeds.
# Veto by returning errors.
CanAbandon<native><native_callable><public>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error)
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `Join 後、既定の CanAbandon → 拒否に上書きして Abandon` → `default=ok abandon=error(2;) coll.quests=1(this=1) coll.participants=1(this=1) log=[Q.OnJoin(c=1o=1r=1),P.OnJoin(c=1o=1r=1),C.OnJoin]`

## 例
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

no_quit_error := class(quest_error){}

canabandon_example := class(quest):
    Veto:no_quit_error = no_quit_error{}

    # 放棄を拒否する
    CanAbandon<override>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error) =
        MakeError(array{Veto})
```
