# health_powerup_device.GetMagnitude

> Summary: Returns the current *Magnitude* for the powerup. For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the current *Magnitude* for the powerup.
# For the Health Powerup, this is the amount of health or shield that the powerup will add or remove,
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

# パワーアップの現在の*Magnitude*を返す。ヘルスパワーアップでは、加算または減算される体力・シールドの量。
getmagnitude_example := class(creative_device):
    @editable
    Target:health_powerup_device = health_powerup_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetMagnitude()
        Print("GetMagnitude の値: {Value}")
```
