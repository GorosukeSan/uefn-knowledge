# subscribable.Subscribe

> Summary: Registers `Callback` to be invoked on matching calls to `signable.Signal`. Returns an unsubscriber object. Call `cancelable.Cancel` on the unsubscriber to unregister `Callback`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Declaration
```verse
# Registers `Callback` to be invoked on matching calls to `signable.Signal`.
# Returns an unsubscriber object. Call `cancelable.Cancel` on the unsubscriber to unregister `Callback`.
Subscribe<public>(Callback:type {_(:t):void})<transacts>:cancelable
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Subscribe and Signal x2 → Cancel → Signal` → `calls=2`
- v44.00: `Wait on event(int) with 2 Awaits and 1 Subscribe, and count Signals, subscription Cancel and receptions through proxy_listenable` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## Example
```verse
using { /Verse.org/Simulation }

Watch(Source:subscribable(string)):cancelable =
    Source.Subscribe(OnText)

OnText(Text:string):void =
    Print(Text)
```
