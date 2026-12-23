# has_objective_contributors.AddContributor

> Summary: Records `Agent` as a contributor.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Records `Agent` as a contributor.
AddContributor<native_callable><public>(Agent:agent)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddContributor twice with the same player → Contributors.Length` → `after1=1 after2=2`

## Specification (declarations)
- Digest: "records as many times as `AddContributor` is called" (`Contributors` gets 1 item per call). Adding the same agent twice gives 2 items (the editor record is above).

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

RecordContributor(Holder:has_objective_contributors, Agent:agent)<transacts>:void =
    Holder.AddContributor(Agent)
```
