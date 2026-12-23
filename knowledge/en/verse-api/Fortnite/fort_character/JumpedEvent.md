# fort_character.JumpedEvent

> Summary: Signaled when this `fort_character` jumps. Returns a listenable with a payload of this `fort_character`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Signaled when this `fort_character` jumps. Returns a listenable with a payload of this `fort_character`.
JumpedEvent<public>():listenable(fort_character)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to JumpedEvent / CrouchedEvent / SprintedEvent for 1 second (no input; float with SetLinearVelocity)` → `jumpedWithoutInput=0 crouchEv=0 sprintEv=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# ジャンプしたときに知らせるイベント。
jumpedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        # 参加中のプレイヤーのキャラクターごとにイベントを購読する
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            Character.JumpedEvent().Subscribe(OnEvent)

    OnEvent(Character:fort_character):void =
        Print("ジャンプした")
```
