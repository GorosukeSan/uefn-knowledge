# post_process_device.BlendOutForAll

> Summary: Starts blending out the post process effect to 0 strength for all players.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Starts blending out the post process effect to 0 strength for all players.
BlendOutForAll<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `BlendIn(P) → 0.3 seconds → BlendOut(P) → BlendInForAll → BlendOutForAll → Reset(P) → ResetForAll → Disable(P) → Enable(P)` → `no error`
- v44.00: `BlendInForAll → 3 seconds → BlendOutForAll → 3 seconds → Disable → BlendInForAll → Enable → BlendIn(P) → ResetForAll. Running totals of completion events` → `| inAll: inDone=0 outDone=0 | outAll: inDone=0 outDone=0 | off: inDone=0 outDone=0 | inOff: inDone=0 outDone=0 | on: inDone=0 outDone=0 | inP: inDone=1 outDone=0 | reset: inDone=1 outDone=0 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

blendoutforall_example := class(creative_device):
    @editable
    Device:post_process_device = post_process_device{}

    OnBegin<override>()<suspends>:void =
        Device.BlendOutForAll()
```
