# score_manager_device.Disable

> Summary: Disables this device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Disables this device.
Disable<public>(Agent:agent):void = external {}

# Disables this device.
Disable<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetScoreAward → SetScoreAward(5) → Increment → Activate(P) → Decrement → Activate(P) → Reset(P) → Disable(P) → Activate(P) → Enable(P) → SetToAgentScore(P) (GetCurrentScore at each step)` → `award0=1 score0=0 | set5=5 inc=5 activate->score=5 | dec=5 activate->score=10 | reset->score=10 award=1 | disabled activate->score=10 | setToAgentScore->award=10`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disable_example := class(creative_device):
    @editable
    Device:score_manager_device = score_manager_device{}

    OnBegin<override>()<suspends>:void =
        Device.Disable()
```
