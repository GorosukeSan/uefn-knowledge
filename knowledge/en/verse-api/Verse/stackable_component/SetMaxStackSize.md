# stackable_component.SetMaxStackSize

> Summary: Sets the maximum stack size for this component. If NewMaxStackSize is false, stack size is unlimited. If ClampStackSize is true, StackSize will be clamped to NewMaxStackSize.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Sets the maximum stack size for this component. If NewMaxStackSize is false, stack size is unlimited. If ClampStackSize is true, StackSize will be clamped to NewMaxStackSize.
SetMaxStackSize<final><native><public>(NewMaxStackSize:?int, ?ClampStackSize:logic = external {})<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Count 8 with Max=5 (no rounding) → Max=3 (with rounding)` → `noClamp=8 clamp=3 max=3`

## Specification
- With a count of 8, `Max=5` (no clamping) leaves `StackSize` at 8, and `Max=3` (with clamping) makes it 3 (UEFN editor record: `noClamp=8 clamp=3 max=3`).

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 上限を 3 に下げ、超えている分も丸める
Limit(S:stackable_component)<transacts>:void =
    S.SetMaxStackSize(option{3}, ?ClampStackSize := true)

# 無制限にする（リテラル false だけを渡すと V3509 になるので 2 引数目を付ける）
Unlimit(S:stackable_component)<transacts>:void =
    S.SetMaxStackSize(false, ?ClampStackSize := false)
```
