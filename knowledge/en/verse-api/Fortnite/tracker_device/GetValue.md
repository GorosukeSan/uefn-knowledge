# tracker_device.GetValue

> Summary: Returns the current total tracked value for all players.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the current total tracked value for all players.
GetValue<public>()<transacts>:int = external {}

# Returns the current total tracked value for the team at `TeamIndex`.
GetValue<public>(TeamIndex:int)<transacts>:int = external {}

# Returns the current tracked value for `Agent`.
GetValue<public>(Agent:agent)<transacts>:int = external {}
```

- Overloads: 3

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Various GetValue before assignment and after Assign → Increment(P)` → `unassigned: v=0 p=0 t0=0 t1=0 t2=0 | assigned+1: v=1 p=1 t1=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getvalue_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 全体の値と押した人の値を読む。
        Print("全体 {Device.GetValue()} / 自分 {Device.GetValue(Agent)}")
```
