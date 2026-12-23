# conditional_button_device.GetItemCountRequired

> Summary: Returns the total quantity of a specific key item type that needs to be collected in order to activate the switch.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the total quantity of a specific key item type that needs to be collected in order to activate the switch.
GetItemCountRequired<public>(KeyItemIndex:int)<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetItemCountRequired(0 / 1 / -1)` → `0=1 1=1 -1=0`
<!-- CHK:BEGIN -->

## Notes
- An out-of-range index of -1 returned 0.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# キーアイテムの必要数を返す。
getitemcountrequired_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetItemCountRequired(0)
        Print("GetItemCountRequired の値: {Value}")
```
