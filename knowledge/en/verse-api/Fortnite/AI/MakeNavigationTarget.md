# AI.MakeNavigationTarget

> Summary: Generate a navigation_target from any position.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/AI`

## Declaration
```verse
# Generate a navigation_target from any position.
MakeNavigationTarget<native><public>(Position:(/Verse.org/SpatialMath:)vector3):navigation_target

# Generate a navigation_target from any position.
MakeNavigationTarget<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3):navigation_target = external {}

# Generate a navigation_target from an agent.
MakeNavigationTarget<native><public>(Agent:agent):navigation_target
```

- Overloads: 3

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): passed a navigation_target made from a position to `navigatable.NavigateTo`, and it arrived with Reached

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# 位置から navigation_target を作る。NPC の移動先として使える。
makenavigationtarget_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        Target := MakeNavigationTarget(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
        Print("移動先を作った")
```
