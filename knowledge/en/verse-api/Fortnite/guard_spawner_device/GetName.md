# guard_spawner_device.GetName

> Summary: Gets the name of the guard in the hire the guard conversation and elimination feed.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Gets the name of the guard in the hire the guard conversation and elimination feed.
GetName<public>():string = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `GetName` → `ProbeGuard`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Returns the name of the guards.
getname_example := class(creative_device):
    @editable
    Target:guard_spawner_device = guard_spawner_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetName()
        Print("GetName value: {Value}")
```
