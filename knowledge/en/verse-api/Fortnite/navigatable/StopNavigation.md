# navigatable.StopNavigation

> Summary: Stop navigation
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component.StopNavigation` instead."}
# Stop navigation
StopNavigation<public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@deprecated {Message := "Use `npc_actions_component.StopNavigation` instead."}`: deprecated

## Notes
- Deprecated: use `npc_actions_component.StopNavigation`.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /UnrealEngine.com/Temporary/SpatialMath }

stopnavigation_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            if (Nav := Character.GetNavigatable[]):
                Run(Nav)

    Run(Nav:navigatable):void =
        Nav.StopNavigation()
```
