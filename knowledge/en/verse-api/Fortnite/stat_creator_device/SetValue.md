# stat_creator_device.SetValue

> Summary: Updates stat Value for `Agent`. Succeeds if *Scope* is set to *Agent* and `Agent` passes the requirement checks on the device. If the stat does not have levels, `Value` is clamped between 0 and *Max Value*. If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100* and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Updates stat Value for `Agent`.
# Succeeds if *Scope* is set to *Agent* and `Agent` passes the requirement checks on the device.
# If the stat does not have levels, `Value` is clamped between 0 and *Max Value*.
# If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will
# decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100*
# and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
SetValue<public>(Agent:agent, Value:int)<transacts><decides>:void = external {}

# Updates stat Value for `Team`.
# Succeeds if *Scope* is set to *Team* and `Team` passes the requirement checks on the device.
# If the stat does not have levels, `Value` is clamped between 0 and *Max Value*.
# If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will
# decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100*
# and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
SetValue<public>(Team:team, Value:int)<transacts><decides>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Verified (v44.00, in the editor; read back, and negative values become 0): `GetName → GetValue[P] → SetValue[P, 7] → GetValue → SetLevel[P, 2] → GetLevel → ForMatch versions → restore` → `name=[Stat] value0=0 set7=1->7 level0=0 setLv2=1->0 | match value0=fail set3=0->fail level0=fail setLv1=0->fail | setNeg=1->0`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `SetValue[P, 3] → the same value → SetValue[P, 1000000] → SetLevel[P, 1] → SetValue[P, 0]. Read back and running totals of events` → `| set3: ok=1 v=3 lv=0 val=1 lvl=0 max=0 | set3again: ok=1 v=3 lv=0 val=1 lvl=0 max=0 | setBig: ok=1 v=1000000 lv=0 val=2 lvl=0 max=0 | level1: ok=1 v=1000000 lv=0 val=2 lvl=0 max=0 | set0: ok=1 v=0 lv=0 val=2 lvl=0 max=0 `
- Partially verified (v44.00, in the editor): setting the same value again succeeds, but ValueChangedEvent does not fire. With default settings, 1000000 is accepted as is.

## Notes
- Without levels, the value is clamped from 0 to *Max Value*. With levels, it is not clamped; out-of-range values are converted into level increases or decreases.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

setvalue_example := class(creative_device):
    @editable
    Device:stat_creator_device = stat_creator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.SetValue[Agent, 10]):
            Print("値を 10 にした")
        else:
            Print("値を設定できない")
```
