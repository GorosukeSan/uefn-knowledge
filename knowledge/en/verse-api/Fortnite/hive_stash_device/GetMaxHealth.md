# hive_stash_device.GetMaxHealth

> Summary: Get the device's current maximum health.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Get the device's current maximum health.
GetMaxHealth<override>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# デバイスの現在の最大体力を返す。
getmaxhealth_example := class(creative_device):
    @editable
    Target:hive_stash_device = hive_stash_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetMaxHealth()
        Print("GetMaxHealth の値: {Value}")
```
