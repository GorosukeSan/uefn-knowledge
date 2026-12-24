# invalidatable.IsValid

> Summary: Succeeds if this object is still valid.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Succeeds if this object is still valid.
IsValid<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `IsValid → Dispose → IsValid → Dispose again as an invalidatable` → `before=t afterDispose=f afterSecondDispose=f`

## Example
```verse
using { /Verse.org/Simulation }

Report(Target:invalidatable):void =
    if (Target.IsValid[]):
        Print("Still valid")
    else:
        Print("No longer valid")
```
