# stat_creator_device.SetValue

> Summary: Updates stat Value for `Agent`. Succeeds if *Scope* is set to *Agent* and `Agent` passes the requirement checks on the device. If the stat does not have levels, `Value` is clamped between 0 and *Max Value*. If the stat does have levels, the Value is not clamped and setting a value below 0 or above *Max Value* will decrement or increment the level appropriately. e.g. if *Number of Levels* is 10, *Max Value is 100* and you are currently level 0, a `Value` of 550 will set you to Level 5 and Value 50.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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

## Notes
- Without levels, the value is clamped from 0 to *Max Value*. With levels, it is not clamped; out-of-range values are converted into level increases or decreases.
