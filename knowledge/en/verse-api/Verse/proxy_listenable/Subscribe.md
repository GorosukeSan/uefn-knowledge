# proxy_listenable.Subscribe

> Summary: Subscribe to the underlying listenable with the specified callback.Identical in behavior to subscribing to the underlying listenable directly if it were accessible.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Subscribe to the underlying listenable with the specified callback.Identical in behavior to subscribing to the underlying listenable directly if it were accessible.
Subscribe<override>(Callback:type {_(:payload):void})<transacts>:cancelable = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to a proxy → Signal(1) → Cancel → Signal(10)` → `count=1 sum=1`

## Example
```verse
using { /Verse.org/Simulation }

Watch(Source:proxy_listenable(int)):cancelable =
    Source.Subscribe(OnValue)

OnValue(Value:int):void =
    Print("value: {Value}")
```
