# fort_character.SprintedEvent

> Summary: Signaled when this `fort_character` changes sprint state. Sends `tuple` payload: - 0: the `fort_character` that changed sprint state. - 1: `true` if the character is sprinting. `false` if the character stopped sprinting.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Signaled when this `fort_character` changes sprint state.
# Sends `tuple` payload:
# - 0: the `fort_character` that changed sprint state.
# - 1: `true` if the character is sprinting. `false` if the character stopped sprinting.
SprintedEvent<public>():listenable(tuple(fort_character, logic))
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 走り始め・走り終わりを知らせるイベント。
sprintedevent_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        # 参加中のプレイヤーのキャラクターごとにイベントを購読する
        for (Player : GetPlayspace().GetPlayers(), Character := Player.GetFortCharacter[]):
            Character.SprintedEvent().Subscribe(OnEvent)

    OnEvent(Result:tuple(fort_character, logic)):void =
        if (Result(1) = true):
            Print("走り始めた")
        else:
            Print("走るのをやめた")
```
