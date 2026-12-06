# interactable_component.Disable

> Summary: Disable interaction with the component. Disabled components do not provide interaction prompts.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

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
