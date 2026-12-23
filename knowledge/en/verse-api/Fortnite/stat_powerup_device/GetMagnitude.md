# stat_powerup_device.GetMagnitude

> Summary: Returns the current *Magnitude* for the powerup. For the Stat Powerup, this is the value of the stat that the powerup will add or remove to a player that picks up the powerup.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the current *Magnitude* for the powerup.
# For the Stat Powerup, this is the value of the stat that the powerup will add or remove to a player that picks up the powerup.
GetMagnitude<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getmagnitude_example := class(creative_device):
    @editable
    Device:stat_powerup_device = stat_powerup_device{}

    OnBegin<override>()<suspends>:void =
        Print("加減算される値 {Device.GetMagnitude()}")
```
