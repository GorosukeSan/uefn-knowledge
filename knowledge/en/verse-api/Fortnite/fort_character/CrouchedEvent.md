# fort_character.CrouchedEvent

> Summary: Signaled when this `fort_character` changes crouch state. Sends `tuple` payload: - 0: the `fort_character` that changed crouch states. - 1: `true` if the character is crouching. `false` if the character is not crouching.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Signaled when this `fort_character` changes crouch state.
# Sends `tuple` payload:
# - 0: the `fort_character` that changed crouch states.
# - 1: `true` if the character is crouching. `false` if the character is not crouching.
CrouchedEvent<public>():listenable(tuple(fort_character, logic))
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to CrouchedEvent for 1 second (no input, dropped from 20m up)` → `events=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# しゃがみ状態が変わったときに知らせるイベント。
crouchedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        # 参加中のプレイヤーのキャラクターごとにイベントを購読する
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            Character.CrouchedEvent().Subscribe(OnEvent)

    OnEvent(Result:tuple(fort_character, logic)):void =
        if (Result(1) = true):
            Print("しゃがんだ")
        else:
            Print("しゃがみをやめた")
```
