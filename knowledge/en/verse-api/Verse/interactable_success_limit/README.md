# interactable_success_limit

> Summary: The [basic_interactable_component](../basic_interactable_component/README.md) setting that disables it after a number of successes.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
Use it when everyone shares one count, such as a supply box that is empty after three uses. It cannot do "once per person". For that, count the `agent` from `SucceededEvent` in an `[agent]int` map.

## How to use it
Put it in `SuccessLimit` on the `basic_interactable_component`. `ClearSuccessfulInteractionCount()` resets the count so it can be used again.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Attach next to a basic_interactable_component with SuccessLimit set
supply_stock_component<public> := class<final_super>(component):
    # Uses left. Fails when there is no limit
    GetStock<public>()<transacts><decides>:int =
        Limit := Entity.GetComponent[basic_interactable_component].SuccessLimit?
        Limit.MaxSuccessfulInteractions? - Limit.SuccessfulInteractionCount

    # Call at the start of a round
    Refill<public>():void =
        if (Limit := Entity.GetComponent[basic_interactable_component].SuccessLimit?):
            Limit.ClearSuccessfulInteractionCount()
```

## Behavior and notes
- On reaching the limit, holds in progress are canceled and nobody can use it.
- `MaxSuccessfulInteractions` defaults to `false`, which means no limit.
- Successes made with `Start[]` from code were not counted, and `CanInteract[]` still succeeded with a limit of 1 (v44.00). Test the limit by actually pressing.

## Declaration
```verse
# Used to set a limit of times to interact.
interactable_success_limit<native><public> := class<concrete>:
    # The number of times the component can be successfully interacted with. A value of false is unlimited.
    # When SuccessfulInteractionCount reaches MaxSuccessfulInteractions all active interactions are canceled, and the component cannot be interacted with.
    var MaxSuccessfulInteractions<public>:?int = external {}

    # The number of times this component has had a successful interaction.
    var SuccessfulInteractionCount<public>:int = external {}

    # Resets the counter for the times this component has had a successful interaction.
    ClearSuccessfulInteractionCount<native><public>()<transacts>:void
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `MaxSuccessfulInteractions` | `?int` | How many successes are allowed. `false` means no limit |
| `SuccessfulInteractionCount` | `int` | Successes so far |

## Functions
| Function | Description |
| --- | --- |
| `ClearSuccessfulInteractionCount` | Resets the count to 0 |
