# fort_character.GetFortLeashable

> Summary: Get the current fort_leashable interface for the specified character.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@deprecated {Message := "Use `guard_actions_component` instead."}
# Get the current fort_leashable interface for the specified character.
(InCharacter:fort_character).GetFortLeashable<public>()<transacts><decides>:fort_leashable = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@deprecated {Message := "Use `guard_actions_component` instead."}`: deprecated
- Extension function: call `X.GetFortLeashable(...)` on a value of `fort_character`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetFortLeashable / GetFocusInterface / GetNavigatable on the player's character` → `leashable=fail focus=fail navigatable=fail`
<!-- CHK:BEGIN -->

## Notes
- Deprecated. Use `guard_actions_component`

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 指定したキャラクターの現在の `fort_leashable` インターフェースを返す。
getfortleashable_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Result := Character.GetFortLeashable[]):
                Print("GetFortLeashable で値が取れた")
            else:
                Print("GetFortLeashable が失敗した")
```
