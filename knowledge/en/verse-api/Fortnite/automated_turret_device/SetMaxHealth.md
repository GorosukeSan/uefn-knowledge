# automated_turret_device.SetMaxHealth

> Summary: automated_turret_device.SetMaxHealth
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Devices`

## Declaration
```verse
SetMaxHealth<override>(MaxHealth:float)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `SetMaxHealth(2x) / SetMaxHealth(10) → GetMaxHealth and GetHealth` → `max=2000.000000->4000.000000 healthAfter=4000.000000 | max10 health=10.000000`
- Partially verified (v44.00, in the editor): `Halve the health, then change the max to 2x and 1/4, and watch how current health moves when not full` → `half=1000.000000 | max x2: max=4000.000000 health=2000.000000 | max /4: max=500.000000 health=250.000000`
<!-- CHK:BEGIN -->

## Notes
- At full health, setting max health to 4000 made current health 4000, and setting it to 10 made current health 10 (the ratio stays 1).
- At half health, doubling the maximum doubled the current health too; quartering the maximum quartered the current health (the ratio stayed 0.5).

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# 最大体力を設定する。現在体力は、最大に対する割合を保って変わる。
setmaxhealth_example := class(creative_device):
    @editable
    Target:automated_turret_device = automated_turret_device{}
    @editable
    Trigger:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        Trigger.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        Target.SetMaxHealth(200.0)
```
