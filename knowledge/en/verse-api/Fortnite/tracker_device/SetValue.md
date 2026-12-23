# tracker_device.SetValue

> Summary: Sets the current tracked value for the device for all active players.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the current tracked value for the device for all active players.
SetValue<public>(Value:int):void = external {}

# Sets the current tracked value for the device for the Team at the `TeamIndex`.
# If *Sharing* is set to *Individual*, this will set the value for all team members.
# If *Sharing* is set to *All*, this will set the value for all players.
SetValue<public>(TeamIndex:int, Value:int):void = external {}

# Sets the current tracked value for the device for a specific 'Agent'.
# If *Sharing* is set to *Team*, this will set the value for their team.
# If *Sharing* is set to *All*, this will set the value for everyone.
SetValue<public>(Agent:agent, Value:int):void = external {}
```

- Overloads: 3

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Assign(P) → GetValue() / (P) / (team) after each SetValue(3) / SetValue(P, 2) / SetValue(1, 4)` → `all3: v=3 p=3 t0=0 t1=3 | agent2: v=2 p=2 t1=2 | team1=4: v=4 p=4 t1=4`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setvalue_example := class(creative_device):
    @editable
    Device:tracker_device = tracker_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        # 押した人の値を 3 にする。
        Device.SetValue(Agent, 3)
```
