# conditional_button_device.GetRemainingItemCountRequired

> Summary: Returns the remaining quantity of a specific key item type that needs to be collected in order to activate the switch.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the remaining quantity of a specific key item type that needs to be collected in order to activate the switch.
GetRemainingItemCountRequired<public>(KeyItemIndex:int)<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetRemainingItemCountRequired(0 / 1)` → `0=1 1=1`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# キーアイテムがあと何個いるかを返す。
getremainingitemcountrequired_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetRemainingItemCountRequired(0)
        Print("GetRemainingItemCountRequired の値: {Value}")
```
