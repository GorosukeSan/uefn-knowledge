# conditional_button_device.GetItemCount

> Summary: Returns how many items an `Agent` has of the item stored at `KeyItemIndex`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns how many items an `Agent` has of the item stored at `KeyItemIndex`.
GetItemCount<public>(Agent:agent, KeyItemIndex:int):int = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetItemCount(P, 0 / 1) (no items given)` → `0=0 1=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# agent がそのキーアイテムを何個持っているかを返す。
getitemcount_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Value := Target.GetItemCount(Agent, 0)
        Print("GetItemCount の値: {Value}")
```
