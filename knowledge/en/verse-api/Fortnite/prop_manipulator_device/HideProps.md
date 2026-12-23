# prop_manipulator_device.HideProps

> Summary: Hides all props affected by this device.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Hides all props affected by this device.
HideProps<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `HideProps → ShowProps → ExhaustResources → RestockResources → RestoreHealth → Disable → ExhaustResources → Enable → SetResourceOverridesActive → DisableResourceNodeOverrides. Running totals of events` → `| hide: dmg=0 destr=0 harv=0 depl=0 | show: dmg=0 destr=0 harv=0 depl=0 | exhaust: dmg=0 destr=0 harv=0 depl=0 | restock: dmg=0 destr=0 harv=0 depl=0 | heal: dmg=0 destr=0 harv=0 depl=0 | off: dmg=0 destr=0 harv=0 depl=0 | exhaustOff: dmg=0 destr=0 harv=0 depl=0 | on: dmg=0 destr=0 harv=0 depl=0 | over: dmg=0 destr=0 harv=0 depl=0 | overOff: dmg=0 destr=0 harv=0 depl=0 `

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hideprops_example := class(creative_device):
    @editable
    Device:prop_manipulator_device = prop_manipulator_device{}

    OnBegin<override>()<suspends>:void =
        # 影響下のプロップを隠す。
        Device.HideProps()
```
