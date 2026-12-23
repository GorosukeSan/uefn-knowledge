# quest_reward.CanGrant

> Summary: Succeeds if this reward may be granted at all; the default succeeds, and a veto is an error return.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Succeeds if this reward may be granted at all; the default succeeds, and a veto is an error return.
CanGrant<native><native_callable><public>()<reads>:result(void, []quest_reward_error)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Grant with Veto` → `veto=error(1) calls=0`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Ready(R:quest_reward)<reads>:logic =
    if (R.CanGrant().GetSuccess[]):
        true
    else:
        false
```
