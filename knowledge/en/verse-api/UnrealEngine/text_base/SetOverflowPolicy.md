# text_base.SetOverflowPolicy

> Summary: Sets the policy that determine what happens when the text is longer than its allowed length.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# Sets the policy that determine what happens when the text is longer than its allowed length.
SetOverflowPolicy<native><public>(InOverflowPolicy:text_overflow_policy):void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Set Ellipsis without adding to the screen, set Clip on screen and read it` → `offScreen(Ellipsis)=Ellipsis onScreen(Clip)=Clip`
