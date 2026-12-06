# stat_creator_device.SetLevel

> Summary: Updates stat Level for `Agent`. Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Agent*. Altering stat Level will set `Agent`'s stat Value to 0.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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

## Notes
- Changing the level resets that state value to 0.
