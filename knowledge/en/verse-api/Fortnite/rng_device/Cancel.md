# rng_device.Cancel

> Summary: Cancels the active number generation.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Cancels the active number generation.
Cancel<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Subscribe to Win / Lose / RolledMax / RolledMin → Activate(P) 10 times (0.6 seconds each) → counts → 3 times while Disabled → Enable → Cancel` → `10x win=1 lose=1 max=0 min=1 | disabled3x win=0 lose=0 | activate+cancel win=0 lose=0`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Activate × 3 (every 3 seconds) → Cancel right after Activate → Disable → Activate → Enable → Activate. Running totals of events` → `| roll1: win=0 lose=1 max=0 min=0 | roll2: win=0 lose=1 max=0 min=0 | roll3: win=0 lose=2 max=0 min=1 | rollCancel: win=0 lose=2 max=0 min=1 | off: win=0 lose=2 max=0 min=1 | on: win=0 lose=3 max=0 min=2 `
- Partially verified (v44.00, in the editor): with Cancel right after Activate, no result event fired even after waiting 3 seconds.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

cancel_example := class(creative_device):
    @editable
    Device:rng_device = rng_device{}

    OnBegin<override>()<suspends>:void =
        # 進行中の数値生成を取り消す。
        Device.Activate()
        Device.Cancel()
```
