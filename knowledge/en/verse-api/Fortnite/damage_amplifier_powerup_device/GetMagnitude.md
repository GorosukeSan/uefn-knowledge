# damage_amplifier_powerup_device.GetMagnitude

> Summary: Returns the current *Magnitude* for the powerup. For the Damage Amplifier Powerup, this is the damage multiplier.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the current *Magnitude* for the powerup.
# For the Damage Amplifier Powerup, this is the damage multiplier.
GetMagnitude<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `GetMagnitude → SetMagnitude(2.5) and (-1) → read back → restore. GetDuration → SetDuration(7) and (-3) → read back` → `magnitude 2.000000 -> 2.500000 -> neg 0.000000 | duration 3.000000 -> 7.000000 -> neg 0.000000`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# パワーアップの現在の *Magnitude* を返す。
getmagnitude_example := class(creative_device):
    @editable
    Target:damage_amplifier_powerup_device = damage_amplifier_powerup_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetMagnitude()
        Print("GetMagnitude の値: {Value}")
```
