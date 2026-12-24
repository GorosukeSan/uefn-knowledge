# stackable_component.SetMaxStackSize

> Summary: Sets the maximum stack size for this component. If NewMaxStackSize is false, stack size is unlimited. If ClampStackSize is true, StackSize will be clamped to NewMaxStackSize.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Sets the maximum stack size for this component. If NewMaxStackSize is false, stack size is unlimited. If ClampStackSize is true, StackSize will be clamped to NewMaxStackSize.
SetMaxStackSize<final><native><public>(NewMaxStackSize:?int, ?ClampStackSize:logic = external {})<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- v44.00: `Count 8 with Max=5 (no rounding) → Max=3 (with rounding)` → `noClamp=8 clamp=3 max=3`

## Specification
- With a count of 8, `Max=5` (no clamping) leaves `StackSize` at 8, and `Max=3` (with clamping) makes it 3 (UEFN editor record: `noClamp=8 clamp=3 max=3`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Lower the limit to 3 and clamp any excess
Limit(S:stackable_component)<transacts>:void =
    S.SetMaxStackSize(option{3}, ?ClampStackSize := true)

# Make it unlimited (passing only the literal false gives V3509, so add the second argument)
Unlimit(S:stackable_component)<transacts>:void =
    S.SetMaxStackSize(false, ?ClampStackSize := false)
```
