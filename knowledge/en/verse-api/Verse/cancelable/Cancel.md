# cancelable.Cancel

> Summary: Prevents any current or future work from completing.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Prevents any current or future work from completing.
Cancel<native_callable><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Cancel() twice → Signal` → `calls=0 (no error)`
- Verified (v44.00, in the editor; after Cancel only that reception stops, and the other subscription continued): `Wait on event(int) with 2 Awaits and 1 Subscribe, and count Signals, subscription Cancel and receptions through proxy_listenable` → `log=a1,b1,sub1,sub2 proxy=sub1,sub2,sub3`

## Example
```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

cancel_example := class(creative_device):
    var Handle:?cancelable = false

    OnBegin<override>()<suspends>:void =
        Gate := event(){}
        set Handle = option{Gate.Subscribe(OnSignal)}
        Gate.Signal()
        # 購読を解除する。以降の Signal ではもう呼ばれない
        if (H := Handle?):
            H.Cancel()
        Gate.Signal()

    OnSignal():void =
        Print("signaled")
```
