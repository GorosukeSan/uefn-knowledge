# fort_character.EliminatedEvent

> 要約: このキャラクターが倒されたときに届きます。撃破の点数、脱落の判定、復帰待ちの始まりに使います。
> 対象: UEFN v44.10 ／ モジュール: `/Fortnite.com/Characters`

## 宣言
```verse
# Signaled when this `fort_character` is eliminated from the match.
EliminatedEvent<public>():listenable(elimination_result)
```

## 使い方
サブスクライブするのは、倒される側のキャラクターです。倒した人へ点を付けるときは、届いた`elimination_result`の`EliminatingCharacter`からたどります。

（型チェック済み・v44.10）
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ほかの人を倒したら点を付ける
elimination_score_device := class(creative_device):
    @editable
    ScoreManager:score_manager_device = score_manager_device{}

    OnBegin<override>()<suspends>:void =
        for:
            Player : GetPlayspace().GetPlayers()
            Character := Player.GetFortCharacter[]
        do:
            Character.EliminatedEvent().Subscribe(OnEliminated)

    OnEliminated(Result:elimination_result):void =
        if:
            Attacker := Result.EliminatingCharacter?
            Attacker <> Result.EliminatedCharacter
            AttackerAgent := Attacker.GetAgent[]
        then:
            ScoreManager.Activate(AttackerAgent)
        else:
            Print("落下や環境など、相手のいない脱落")
```

`EliminatingCharacter`は`?fort_character`で、環境ダメージのように相手がキャラクターでなければ空です。ただし、値があれば必ず相手がいるわけではありません。v44.00で本人の`Damage(10000.0)`を呼んで倒したときも、値が入っていました。そのため、倒された本人と違うことも条件に並べています。

## サブスクライブは1人に1回
復帰しても`fort_character`は同じ物で、サブスクライブも続きます。スポーンのたびにサブスクライブを足すと、1回倒されただけで関数が何回も呼ばれます。スポーンでサブスクライブする作りにするなら、前の`cancelable`を`Cancel`してから付け直してください。

上の例が見ているのは、始まったときにいた人だけです。後から来た人は[fort_playspace](../fort_playspace/README.md)の`PlayerAddedEvent`で足します。入退場まで含めた完成形は[EliminationStreak](../../../uefn/06_Samples/EliminationStreak.md)にあります。

## 倒された体には触らない
届いた後は`IsActive[]`が失敗し、体への操作の多くは、エラーも出ずに効きません。回復や移動は復帰してから行います（[復帰の待ち方](IsActive.md)）。v44.00で試したときは、6秒後には復帰していました。

## 関連
- [elimination_result](../elimination_result/README.md)
- [撃破・リスポーン・終了判定](../../../uefn/04_Gameplay_Platform/EliminationRespawnAndEndCondition.md)
