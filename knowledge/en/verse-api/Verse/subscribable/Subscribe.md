# subscribable.Subscribe

> Summary: Registers `Callback` to be invoked on matching calls to `signable.Signal`. Returns an unsubscriber object. Call `cancelable.Cancel` on the unsubscriber to unregister `Callback`.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Registers `Callback` to be invoked on matching calls to `signable.Signal`.
# Returns an unsubscriber object. Call `cancelable.Cancel` on the unsubscriber to unregister `Callback`.
Subscribe<public>(Callback:type {_(:t):void})<transacts>:cancelable
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe and Signal x2 → Cancel → Signal` → `calls=2`
