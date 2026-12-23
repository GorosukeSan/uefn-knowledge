# prop_manipulator_device.SetResourceOverridesActive

> Summary: Sets the *Override Resource* option to *Yes*.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Override Resource* option to *Yes*.
SetResourceOverridesActive<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `HideProps → ShowProps → ExhaustResources → RestockResources → RestoreHealth → SetResourceOverridesActive → DisableResourceNodeOverrides → Disable → Enable` → `no error`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

setresourceoverridesactive_example := class(creative_device):
    @editable
    Device:prop_manipulator_device = prop_manipulator_device{}

    OnBegin<override>()<suspends>:void =
        Device.SetResourceOverridesActive()
```
