# stat_creator_device.SetLevel

> Summary: Updates stat Level for `Agent`. Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Agent*. Altering stat Level will set `Agent`'s stat Value to 0.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Updates stat Level for `Agent`.
# Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Agent*.
# Altering stat Level will set `Agent`'s stat Value to 0.
SetLevel<public>(Agent:agent, Level:int)<transacts><decides>:void = external {}

# Updates stat Level for `Team`.
# Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Team*.
# Altering stat Level will set `Team`'s stat Value to 0.
SetLevel<public>(Team:team, Level:int)<transacts><decides>:void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetName → GetValue[P] → SetValue[P, 7] → GetValue → SetLevel[P, 2] → GetLevel → ForMatch versions → restore` → `name=[Stat] value0=0 set7=1->7 level0=0 setLv2=1->0 | match value0=fail set3=0->fail level0=fail setLv1=0->fail | setNeg=1->0`
<!-- CHK:BEGIN -->
- Partially verified (v44.00, in the editor): `SetValue[P, 3] → the same value → SetValue[P, 1000000] → SetLevel[P, 1] → SetValue[P, 0]. Read back and running totals of events` → `| set3: ok=1 v=3 lv=0 val=1 lvl=0 max=0 | set3again: ok=1 v=3 lv=0 val=1 lvl=0 max=0 | setBig: ok=1 v=1000000 lv=0 val=2 lvl=0 max=0 | level1: ok=1 v=1000000 lv=0 val=2 lvl=0 max=0 | set0: ok=1 v=0 lv=0 val=2 lvl=0 max=0 `
- Partially verified (v44.00, in the editor): with default settings and no levels, SetLevel[P, 1] succeeds but GetLevel stays 0. LevelChangedEvent does not fire either (the digest says "succeeds when Number of Levels is greater than 0").

## Notes
- Changing the level resets that state value to 0.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

setlevel_example := class(creative_device):
    @editable
    Device:stat_creator_device = stat_creator_device{}
    @editable
    Button:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Button.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (Device.SetLevel[Agent, 2]):
            Print("レベルを 2 にした（値は 0 に戻る）")
        else:
            Print("レベルを設定できない")
```
