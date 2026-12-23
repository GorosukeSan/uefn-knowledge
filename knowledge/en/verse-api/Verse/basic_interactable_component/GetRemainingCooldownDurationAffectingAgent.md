# basic_interactable_component.GetRemainingCooldownDurationAffectingAgent

> Summary: Get the remaining cooldown of the interactable for the supplied agent. This returns the duration left in seconds of either the shared or per agent cooldown, whichever is greater. Returns the same value when called multiple times within a transaction.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Get the remaining cooldown of the interactable for the supplied agent. This returns the duration left in seconds of either the shared or per agent cooldown, whichever is greater. Returns the same value when called multiple times within a transaction.
GetRemainingCooldownDurationAffectingAgent<native><public>(Agent:agent):float
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Before and after Start→Succeed on a component with a 5-second Cooldown` → `before=0.000000 afterSucceed=0.000000`
- Partially verified (v44.00, in the editor): `With a 5-second global cooldown, CanInteract before and after Start (immediate success)` → `before=0.000000 afterSuccess=4.899813 canInteract=fail started=1 succeeded=1 canceled=0`

## Specification
- The return value is `float`. It is 0 when there is no cooldown or it has ended (UEFN editor record: `0.000000` before Start).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# クールダウンが明けるまで待つ
WaitCooldown(C:basic_interactable_component, A:agent)<suspends>:void =
    loop:
        R := C.GetRemainingCooldownDurationAffectingAgent(A)
        if (R <= 0.0):
            break
        Sleep(R)
```
