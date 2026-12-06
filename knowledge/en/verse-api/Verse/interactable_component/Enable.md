# interactable_component.Enable

> Summary: Enable interaction with the component.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Enable interaction with the component.
Enable<native><override>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Disable → Enable on interactable_component{} → IsEnabled, CanInteract, and Start` → `isEnabled=on canInteract=ok start=ok started=1 succeeded=1 canceled=0`
