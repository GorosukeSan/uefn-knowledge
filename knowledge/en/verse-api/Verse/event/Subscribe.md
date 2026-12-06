# event.Subscribe

> Summary: Registers `Callback` to be invoked each time `Signal` is called. Call `Cancel` on the returned `cancelable` to unregister `Callback`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Registers `Callback` to be invoked each time `Signal` is called.
# Call `Cancel` on the returned `cancelable` to unregister `Callback`.
Subscribe<native><override>(Callback:type {_(:t):void})<transacts>:cancelable
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe the same function twice → Signal(5) → Cancel one → Signal(1) → Cancel both → Signal(100)` → `count=2 sum=10 | afterCancelOne count=3 sum=11`
