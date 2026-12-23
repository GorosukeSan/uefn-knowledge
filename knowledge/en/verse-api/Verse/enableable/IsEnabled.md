# enableable.IsEnabled

> Summary: Succeeds if the object is enabled, fails if it’s disabled.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Succeeds if the object is enabled, fails if it’s disabled.
IsEnabled<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Defaults of a basic_interactable_component held as an enableable` → `default=on`

## Example
```verse
using { /Verse.org/Simulation }

Report(Target:enableable):void =
    if (Target.IsEnabled[]):
        Print("enabled")
    else:
        Print("disabled")
```
