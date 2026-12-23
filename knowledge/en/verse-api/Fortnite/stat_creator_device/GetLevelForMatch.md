# stat_creator_device.GetLevelForMatch

> Summary: Returns stat Level for the match. Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Match*.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Returns stat Level for the match.
# Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Match*.
GetLevelForMatch<public>()<transacts><decides>:int = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetName → GetValue[P] → SetValue[P, 7] → GetValue → SetLevel[P, 2] → GetLevel → ForMatch versions → restore` → `name=[Stat] value0=0 set7=1->7 level0=0 setLv2=1->0 | match value0=fail set3=0->fail level0=fail setLv1=0->fail | setNeg=1->0`
<!-- CHK:BEGIN -->

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

getlevelformatch_example := class(creative_device):
    @editable
    Device:stat_creator_device = stat_creator_device{}

    OnBegin<override>()<suspends>:void =
        if (Level := Device.GetLevelForMatch[]):
            Print("マッチのレベル {Level}")
        else:
            Print("Scope がマッチではない")
```
