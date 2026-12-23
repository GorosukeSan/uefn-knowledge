# navigatable.GetCurrentDestination

> Summary: Return the current destination of the character
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component.GetCurrentDestination` instead."}
# Return the current destination of the character
GetCurrentDestination<public>()<transacts><decides>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@deprecated {Message := "Use `npc_actions_component.GetCurrentDestination` instead."}`: deprecated

## Behavior in the editor
- Partially verified (v44.00, in the editor): succeeded in the middle of the movement (after 0.5 seconds)

## Notes
- Deprecated: use `npc_actions_component.GetCurrentDestination`.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

getcurrentdestination_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            if (Nav := Character.GetNavigatable[]):
                Run(Nav)

    Run(Nav:navigatable):void =
        if (Destination := Nav.GetCurrentDestination[]):
            Print("目的地 X={Destination.X}")
        else:
            Print("移動中ではない")
```
