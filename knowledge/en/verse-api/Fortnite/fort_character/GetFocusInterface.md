# fort_character.GetFocusInterface

> Summary: Get the focus_interface interface for the specified character.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component` instead."}
# Get the focus_interface interface for the specified character.
(InCharacter:fort_character).GetFocusInterface<public>()<transacts><decides>:focus_interface = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@deprecated {Message := "Use `npc_actions_component` instead."}`: deprecated
- Extension function: call `X.GetFocusInterface(...)` on a value of `fort_character`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetFocusInterface[] of the player (deprecated)` → `fail`
<!-- CHK:BEGIN -->

## Notes
- Deprecated. Use `npc_actions_component`

## Example
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 指定したキャラクターの `focus_interface` を返す。取得できなければ失敗する（`<decides>`）。
getfocusinterface_example := class(creative_device):
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if:
            Character := Agent.GetFortCharacter[]
        then:
            if (Result := Character.GetFocusInterface[]):
                Print("GetFocusInterface で値が取れた")
            else:
                Print("GetFocusInterface が失敗した")
```
