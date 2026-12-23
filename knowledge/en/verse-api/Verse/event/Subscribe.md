# event.Subscribe

> Summary: Registers `Callback` to be invoked each time `Signal` is called. Call `Cancel` on the returned `cancelable` to unregister `Callback`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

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
- v44.00: `Subscribe the same function twice → Signal(5) → Cancel one → Signal(1) → Cancel both → Signal(100)` → `count=2 sum=10 | afterCancelOne count=3 sum=11`
- v44.00: `Wait on event(int) with 2 Awaits and 1 Subscribe, and count Signals, subscription Cancel and receptions through proxy_listenable` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## Example
```verse
counter := class:
    var Count:int = 0
    OnSignal(X:int):void =
        set Count += X
Listen(E:event(int), C:counter):cancelable = E.Subscribe(C.OnSignal)
```
