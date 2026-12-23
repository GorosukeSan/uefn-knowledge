# fort_character.EliminatedEvent

> Summary: Signaled when this `fort_character` is eliminated from the match.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Signaled when this `fort_character` is eliminated from the match.
EliminatedEvent<public>():listenable(elimination_result)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; EliminatedEvent and IsActive): `Subscribe to EliminatedEvent, Damage(10000) → IsActive after 0.5 s / 6 s` → `eliminated=self killer=some activeAfter=0 activeLater=1 sameChar=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 倒されたときに知らせるイベント。
eliminatedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        # 参加中のプレイヤーのキャラクターごとにイベントを購読する
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            Character.EliminatedEvent().Subscribe(OnEvent)

    OnEvent(Result:elimination_result):void =
        Print("倒された")
```
