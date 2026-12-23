# score_manager_device.SetScoreAward

> Summary: Sets the score to be awarded by the next activation to `Value`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the score to be awarded by the next activation to `Value`.
SetScoreAward<public>(Value:int):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; read back and the score added by Activate): `GetScoreAward → SetScoreAward(5) → Increment → Activate(P) → Decrement → Activate(P) → Reset(P) → Disable(P) → Activate(P) → Enable(P) → SetToAgentScore(P) (GetCurrentScore at each step)` → `award0=1 score0=0 | set5=5 inc=5 activate->score=5 | dec=5 activate->score=10 | reset->score=10 award=1 | disabled activate->score=10 | setToAgentScore->award=10`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setscoreaward_example := class(creative_device):
    @editable
    Device:score_manager_device = score_manager_device{}

    OnBegin<override>()<suspends>:void =
        # 付与量を 50 にして全員に Activate する。
        Device.SetScoreAward(50)
        Device.Activate()
```
