# prop_manipulator_device.DisableResourceNodeOverrides

> Summary: Sets the *Override Resource* option to *No*.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Sets the *Override Resource* option to *No*.
DisableResourceNodeOverrides<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `HideProps → ShowProps → ExhaustResources → RestockResources → RestoreHealth → SetResourceOverridesActive → DisableResourceNodeOverrides → Disable → Enable` → `no error`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

disableresourcenodeoverrides_example := class(creative_device):
    @editable
    Device:prop_manipulator_device = prop_manipulator_device{}

    OnBegin<override>()<suspends>:void =
        Device.DisableResourceNodeOverrides()
```
