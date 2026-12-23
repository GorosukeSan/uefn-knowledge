# Verse.subscribable

> Summary: A parameterless interface implemented by events that can be subscribed to.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# A parameterless interface implemented by events that can be subscribed to.
subscribable<public>() := subscribable(tuple())
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to event(){} as subscribable() → Signal → Cancel → Signal` → `count=1`

## Example
```verse
Counter := class:
    var Count:int = 0
    OnSignal():void = set Count += 1

Watch(S:subscribable(), C:Counter):cancelable = S.Subscribe(C.OnSignal)
```
