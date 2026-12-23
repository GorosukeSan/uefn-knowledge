# post_process_device.BlendInForAll

> Summary: Starts blending in the post process effect to the set strength for all players.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Starts blending in the post process effect to the set strength for all players.
BlendInForAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `BlendIn(P) → 0.3 seconds → BlendOut(P) → BlendInForAll → BlendOutForAll → Reset(P) → ResetForAll → Disable(P) → Enable(P)` → `no error`
- v44.00: `BlendInForAll → 3 seconds → BlendOutForAll → 3 seconds → Disable → BlendInForAll → Enable → BlendIn(P) → ResetForAll. Running totals of completion events` → `| inAll: inDone=0 outDone=0 | outAll: inDone=0 outDone=0 | off: inDone=0 outDone=0 | inOff: inDone=0 outDone=0 | on: inDone=0 outDone=0 | inP: inDone=1 outDone=0 | reset: inDone=1 outDone=0 `
- v44.00: with BlendInForAll / BlendOutForAll no completion event fired even after waiting 3 seconds. With BlendIn(Agent), BlendingInCompleteEvent fired once (default settings).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

blendinforall_example := class(creative_device):
    @editable
    Device:post_process_device = post_process_device{}

    OnBegin<override>()<suspends>:void =
        Device.BlendInForAll()
```
