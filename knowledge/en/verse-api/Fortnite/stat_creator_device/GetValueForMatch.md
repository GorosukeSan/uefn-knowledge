# stat_creator_device.GetValueForMatch

> Summary: Returns stat Value for the match. Succeeds if *Scope* is set to *Match*.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns stat Value for the match.
# Succeeds if *Scope* is set to *Match*.
GetValueForMatch<public>()<transacts><decides>:int = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `GetName → GetValue[P] → SetValue[P, 7] → GetValue → SetLevel[P, 2] → GetLevel → ForMatch versions → restore` → `name=[Stat] value0=0 set7=1->7 level0=0 setLv2=1->0 | match value0=fail set3=0->fail level0=fail setLv1=0->fail | setNeg=1->0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getvalueformatch_example := class(creative_device):
    @editable
    Device:stat_creator_device = stat_creator_device{}

    OnBegin<override>()<suspends>:void =
        if (Value := Device.GetValueForMatch[]):
            Print("Match value {Value}")
        else:
            Print("Scope is not match")
```
