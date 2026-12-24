# interactable_success_limit.ClearSuccessfulInteractionCount

> Summary: Resets the counter for the times this component has had a successful interaction.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Resets the counter for the times this component has had a successful interaction.
ClearSuccessfulInteractionCount<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `With a limit of 1, succeed once → CanInteract → Clear → CanInteract` → `count=0 canAfterLimit=ok afterClear=0 canAfterClear=ok`
- v44.00: `With a limit of 1, succeed once → CanInteract → Clear → CanInteract` → `count=0 canAfterLimit=ok afterClear=0 canAfterClear=ok`

## Specification
- Calling it after one success with a limit of 1 resets the count to 0. `CanInteract[]` succeeded both before and after resetting (UEFN editor record: `count=0 canAfterLimit=ok afterClear=0 canAfterClear=ok`; because `Start[]` from Verse does not increase the count).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Make a used-up component usable again
Refill(C:basic_interactable_component)<transacts>:void =
    if (S := C.SuccessLimit?):
        S.ClearSuccessfulInteractionCount()
```
