# score_manager_device.GetCurrentScore

> Summary: Returns the current score for `Agent`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the current score for `Agent`.
GetCurrentScore<public>(Agent:agent)<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; increases by the award amount on each Activate): `GetScoreAward → SetScoreAward(5) → Increment → Activate(P) → Decrement → Activate(P) → Reset(P) → Disable(P) → Activate(P) → Enable(P) → SetToAgentScore(P) (GetCurrentScore at each step)` → `award0=1 score0=0 | set5=5 inc=5 activate->score=5 | dec=5 activate->score=10 | reset->score=10 award=1 | disabled activate->score=10 | setToAgentScore->award=10`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getcurrentscore_example := class(creative_device):
    @editable
    Device:score_manager_device = score_manager_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Score := Device.GetCurrentScore(Agent)
        Print("現在のスコア: {Score}")
```
