# stackable_component.SetStackSize

> Summary: Sets the stack size of this component. If the provided stack size is invalid, e.g. negative or exceeding MaxStackSize, stack size will not change.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Sets the stack size of this component. If the provided stack size is invalid, e.g. negative or exceeding MaxStackSize, stack size will not change.
SetStackSize<final><native><public>(NewStackSize:int)<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetStackSize with Max=5 in turn: 3 → -1 → 9 → 0` → `set3=3 setNeg=3 set9(max5)=3 set0=0`
