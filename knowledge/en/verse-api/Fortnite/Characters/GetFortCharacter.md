# Characters.GetFortCharacter

> Summary: Returns the `fort_character` for `InAgent`. Fails if `InAgent` is not a `fort_character`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Returns the `fort_character` for `InAgent`. Fails if `InAgent` is not a `fort_character`.
(InAgent:agent).GetFortCharacter<native><public>()<transacts><decides>:fort_character
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Extension function: call `X.GetFortCharacter(...)` on a value of `agent`

## Behavior in the editor
- Verified (v44.00, in the editor; the character obtained twice from the same target matches, and the reverse GetAgent matches): `P.GetFortCharacter[] twice → same object?, is GetAgent P?, IsActive → a plain entity has none (agents only)` → `same=1 agentIsP=1 active=1 players=1`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent から fort_character を取る。キャラクターが無い（リスポーン待ちなど）と失敗する。
getfortcharacter_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            Print("キャラクターを取れた")
        else:
            Print("キャラクターがいない")
```
