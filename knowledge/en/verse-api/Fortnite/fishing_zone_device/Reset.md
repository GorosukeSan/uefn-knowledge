# fishing_zone_device.Reset

> Summary: Resets the number of available uses for this device back to *Uses Allowed*.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Resets the number of available uses for this device back to *Uses Allowed*.
(/Fortnite.com/Devices/fishing_zone_device:)Reset<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Restock → Reset → Disable → Enable` → `no error`

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 利用可能回数を *Uses Allowed* の値に戻す。
reset_example := class(creative_device):
    @editable
    Target:fishing_zone_device = fishing_zone_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Reset()
```
