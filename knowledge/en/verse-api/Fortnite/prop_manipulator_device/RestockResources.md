# prop_manipulator_device.RestockResources

> Summary: Restocks the resources of all props affected by this device.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Restocks the resources of all props affected by this device.
RestockResources<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- v44.00: `HideProps → ShowProps → ExhaustResources → RestockResources → RestoreHealth → SetResourceOverridesActive → DisableResourceNodeOverrides → Disable → Enable` → `no error`
- v44.00: `HideProps → ShowProps → ExhaustResources → RestockResources → RestoreHealth → Disable → ExhaustResources → Enable → SetResourceOverridesActive → DisableResourceNodeOverrides. Running totals of events` → `| hide: dmg=0 destr=0 harv=0 depl=0 | show: dmg=0 destr=0 harv=0 depl=0 | exhaust: dmg=0 destr=0 harv=0 depl=0 | restock: dmg=0 destr=0 harv=0 depl=0 | heal: dmg=0 destr=0 harv=0 depl=0 | off: dmg=0 destr=0 harv=0 depl=0 | exhaustOff: dmg=0 destr=0 harv=0 depl=0 | on: dmg=0 destr=0 harv=0 depl=0 | over: dmg=0 destr=0 harv=0 depl=0 | overOff: dmg=0 destr=0 harv=0 depl=0 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

restockresources_example := class(creative_device):
    @editable
    Device:prop_manipulator_device = prop_manipulator_device{}

    OnBegin<override>()<suspends>:void =
        Device.RestockResources()
```
