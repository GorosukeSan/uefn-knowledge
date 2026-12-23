# interactable_component.Disable

> Summary: Disable interaction with the component. Disabled components do not provide interaction prompts.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Disable interaction with the component. Disabled components do not provide interaction prompts.
Disable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable interactable_component{} → IsEnabled, CanInteract, Start, InteractMessage` → `isEnabled=off canInteract=fail start=fail msg="Can't Interact" started=0 succeeded=0 canceled=0`

## Specification
- After Disable, `IsEnabled[]` fails, and `CanInteract[]` and `Start[]` fail too. StartedEvent / SucceededEvent / CanceledEvent never fire (UEFN editor record).
- Even with `fort_item_pickup_interactable_component`, Disable makes `IsEnabled[]` fail and it cannot be picked up with `Succeed[P]` (UEFN editor record).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 全部まとめて無効にする
DisableAll(Cs:[]interactable_component):void =
    for (C : Cs):
        C.Disable()
```
