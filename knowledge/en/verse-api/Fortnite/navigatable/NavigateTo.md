# navigatable.NavigateTo

> Summary: Navigate toward the specified target
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/AI`

## Declaration
```verse
@deprecated {Message := "Use `npc_actions_component.NavigateTo` instead."}
# Navigate toward the specified target
NavigateTo<public>(Target:navigation_target, ?MovementType:movement_type = external {}, ?ReachRadius:float = external {}, ?AllowPartialPath:logic = external {})<suspends>:navigation_result
```

## Properties (from the declaration)
- Async (call it in a `<suspends>` context or with `spawn`)
- `@deprecated {Message := "Use `npc_actions_component.NavigateTo` instead."}`: deprecated

## Behavior in the editor
- Verified (v44.00, in the editor; return value Reached and the position difference): `400 cm forward with an AI Spawner (default) NPC, ReachRadius 50` → Reached, moved 325cm to 75cm from the target

## Notes
- Deprecated: use `npc_actions_component.NavigateTo`.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /UnrealEngine.com/Temporary/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

navigateto_example := class(creative_device):
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            if (Nav := Character.GetNavigatable[]):
                spawn{Run(Nav)}

    Run(Nav:navigatable)<suspends>:void =
        Target := MakeNavigationTarget(vector3{X := 1000.0, Y := 0.0, Z := 0.0})
        Result := Nav.NavigateTo(Target)
        Print("ナビゲーション終了")
```
