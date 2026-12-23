# powerup_device.GetDuration

> Summary: Returns the *Duration* that this powerup will be active for on any player it is applied to.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the *Duration* that this powerup will be active for on any player it is applied to.
GetDuration<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getduration_example := class(creative_device):
    @editable
    Device:health_powerup_device = health_powerup_device{}

    OnBegin<override>()<suspends>:void =
        Print("効果時間 {Device.GetDuration()} 秒")
```
