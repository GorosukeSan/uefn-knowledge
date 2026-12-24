# AI.MakeNavigationTarget

> Summary: Generate a navigation_target from any position.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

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
- v44.00: passed a navigation_target made from a position to `navigatable.NavigateTo`, and it arrived with Reached

## Example
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/AI }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Creates a navigation_target from a position. It can be used as an NPC destination.
makenavigationtarget_example := class(creative_device):

    OnBegin<override>()<suspends>:void =
        Target := MakeNavigationTarget(vector3{Forward := 0.0, Left := 0.0, Up := 100.0})
        Print("Created a navigation target")
```
