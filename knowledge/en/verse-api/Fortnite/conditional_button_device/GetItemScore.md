# conditional_button_device.GetItemScore

> Summary: Returns the score to be awarded for a key item.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns the score to be awarded for a key item.
GetItemScore<public>(KeyItemIndex:int)<transacts>:int = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `GetItemScore(0 / 1)` → `0=0 1=0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# キーアイテムで入る点を返す。
getitemscore_example := class(creative_device):
    @editable
    Target:conditional_button_device = conditional_button_device{}

    OnBegin<override>()<suspends>:void =
        Value := Target.GetItemScore(0)
        Print("GetItemScore の値: {Value}")
```
