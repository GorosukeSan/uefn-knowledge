# quest_error
> 要約: クエストへの参加や放棄を断るときに返すエラーの基底クラスです。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Progression`

## 使いどころ
[quest](../quest/README.md)の`CanJoin`と`CanAbandon`で返します。始める、終えるを断る方は、別の型の[objective_error](../objective_error/README.md)です。

## 使い方
途中では抜けられないクエストです。

（型チェック済み・v44.10）
```verse
using { /Verse.org/Progression }

in_progress_error := class(quest_error){}

locked_in_quest := class(quest):
    InProgress:in_progress_error = in_progress_error{}

    CanAbandon<override>(Participant:quest_participant, Info:quest_participant_info)<reads>:result(void, []quest_error) =
        if (State = objective_state.Active):
            MakeError(array{InProgress})
        else:
            MakeSuccess()
```

## 動きと注意点
自分で返したエラーは、そのまま`Join`や`Abandon`の戻り値になります。`in_progress_error[Error]`のようにキャストすれば、理由を見分けられます。

同じ人の2回目の参加、終わったクエストへの参加、参加していない人の放棄は、オーバーライドしなくてもエンジンがエラーを返します（v44.00）。

## 宣言
```verse
# Returned when a quest membership call cannot be honored.
quest_error<native><public> := class<abstract><computes><castable>:
```

## 関連
- [quest](../quest/README.md)
- [objective_error](../objective_error/README.md)
