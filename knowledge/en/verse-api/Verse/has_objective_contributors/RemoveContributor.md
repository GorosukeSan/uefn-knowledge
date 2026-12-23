# has_objective_contributors.RemoveContributor

> Summary: Records that `Agent` no longer contributes.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Records that `Agent` no longer contributes.
RemoveContributor<native_callable><public>(Agent:agent)<transacts>:void = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `RemoveContributor on empty → Add twice and Remove once` → `removeWhileEmpty=0 add2remove1=1`

## Specification (declarations)
- Digest: "records that `Agent` is no longer contributing". Removing an agent with no record does nothing, and `Contributors` neither increases nor decreases (the editor record is above: `removeWhileEmpty=0`).

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

DropContributor(Holder:has_objective_contributors, Agent:agent)<transacts>:void =
    Holder.RemoveContributor(Agent)
```
