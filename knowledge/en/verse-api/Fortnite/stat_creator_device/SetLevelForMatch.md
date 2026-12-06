# stat_creator_device.SetLevelForMatch

> Summary: Updates stat Level for the match. Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Match* . Altering stat Level will set the Match's stat Value to 0.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Updates stat Level for the match.
# Succeeds if *Number of Levels* is set to greater than 0 and *Scope* is set to *Match* .
# Altering stat Level will set the Match's stat Value to 0.
SetLevelForMatch<public>(Level:int)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Notes
- When the level changes, the match state value becomes 0.
