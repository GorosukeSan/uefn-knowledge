# stat_creator_device.GetLevel

> Summary: Returns stat Level for `Agent`. Succeeds if *Number of Levels* is set to greater than 0, *Scope* is set to *Player* and `Agent` passes the requirement checks on the device.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns stat Level for `Agent`.
# Succeeds if *Number of Levels* is set to greater than 0, *Scope* is set to *Player*
# and `Agent` passes the requirement checks on the device.
GetLevel<public>(Agent:agent)<transacts><decides>:int = external {}

# Returns stat Level for `Team`.
# Succeeds if *Number of Levels* is set to greater than 0, *Scope* is set to *Team*
# and the `Team` passes the requirement checks on the device.
GetLevel<public>(Team:team)<transacts><decides>:int = external {}
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
