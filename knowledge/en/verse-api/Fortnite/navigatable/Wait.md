# navigatable.Wait

> Summary: Wait for a specific duration
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component.Idle` instead."}
# Wait for a specific duration
Wait<public>(?Duration:float = external {})<suspends>:void
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@deprecated {Message := "Use `npc_actions_component.Idle` instead."}`: deprecated

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Wait(?Duration := 0.5)` returned in 0.50 seconds

## Notes
- Deprecated: use `npc_actions_component.Idle`.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

wait_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            if (Nav := Character.GetNavigatable[]):
                spawn{Run(Nav)}

    Run(Nav:navigatable)<suspends>:void =
        Nav.Wait(?Duration := 2.0)
        Print("2 秒待った")
```
