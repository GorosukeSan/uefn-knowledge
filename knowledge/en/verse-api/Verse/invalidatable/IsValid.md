# invalidatable.IsValid

> Summary: Succeeds if this object is still valid.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Succeeds if this object is still valid.
IsValid<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsValid → Dispose → IsValid → Dispose again as an invalidatable` → `before=t afterDispose=f afterSecondDispose=f`

## Example
```verse
using { /Verse.org/Simulation }

Report(Target:invalidatable):void =
    if (Target.IsValid[]):
        Print("まだ有効")
    else:
        Print("無効になった")
```
