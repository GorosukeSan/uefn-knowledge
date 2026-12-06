# interactable_success_limit.ClearSuccessfulInteractionCount

> Summary: Resets the counter for the times this component has had a successful interaction.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Resets the counter for the times this component has had a successful interaction.
ClearSuccessfulInteractionCount<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `With a limit of 1, succeed once → CanInteract → Clear → CanInteract` → `count=0 canAfterLimit=ok afterClear=0 canAfterClear=ok`
- Partially verified (v44.00, in the editor): `With a limit of 1, succeed once → CanInteract → Clear → CanInteract` → `count=0 canAfterLimit=ok afterClear=0 canAfterClear=ok`
