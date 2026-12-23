# stat_creator_device.SetValueForMatch

> Summary: Updates stat Value for the match. Succeeds if *Scope* is set to *Match*. If the stat does not have levels, `Value` is clamped between 0 and *Max Value*. If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100* and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Updates stat Value for the match.
# Succeeds if *Scope* is set to *Match*.
# If the stat does not have levels, `Value` is clamped between 0 and *Max Value*.
# If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will
# decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100*
# and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
SetValueForMatch<public>(Value:int)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetName → GetValue[P] → SetValue[P, 7] → GetValue → SetLevel[P, 2] → GetLevel → ForMatch versions → restore` → `name=[Stat] value0=0 set7=1->7 level0=0 setLv2=1->0 | match value0=fail set3=0->fail level0=fail setLv1=0->fail | setNeg=1->0`
<!-- CHK:BEGIN -->

## Notes
- Without levels, the value is clamped from 0 to *Max Value*. With levels, it is not clamped; out-of-range values are converted into level increases or decreases.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

setvalueformatch_example := class(creative_device):
    @editable
    Device:stat_creator_device = stat_creator_device{}

    OnBegin<override>()<suspends>:void =
        if (Device.SetValueForMatch[10]):
            Print("マッチの値を 10 にした")
        else:
            Print("設定できない")
```
