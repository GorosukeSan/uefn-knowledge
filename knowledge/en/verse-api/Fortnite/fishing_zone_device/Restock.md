# fishing_zone_device.Restock

> Summary: Returns all caught and removed items to the inventory. This only works when *Pool Type* is set to *Device Inventory*.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns all caught and removed items to the inventory. This only works when *Pool Type* is set to *Device Inventory*.
Restock<public>():void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `Restock → Reset → Disable → Enable` → `no error`

## Notes
- Works only when *Pool Type* is *Device Inventory*

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 釣り上げて取り除かれたアイテムをすべて在庫に戻す。
restock_example := class(creative_device):
    @editable
    Target:fishing_zone_device = fishing_zone_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.Restock()
```
