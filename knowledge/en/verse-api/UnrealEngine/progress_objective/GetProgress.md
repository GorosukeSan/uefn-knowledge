# progress_objective.GetProgress

> Summary: Returns progress in `"X / Y"` format.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Progression`

## Declaration
```verse
# Returns progress in `"X / Y"` format.
GetProgress<override><native><final>()<reads>:message
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions
- `<final>`: cannot be overridden in a derived class

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetProgress on a progress_objective with RequiredProgress 10 (Localize to text)` → `initial=[0 / 10] after3=[3 / 10] fields: progress=3.000000 required=10.000000`
- Partially verified (v44.00, in the editor): `Progress 1 / Required 3` → `text=1 / 3`

## Example
```verse
using { /UnrealEngine.com/Progression }
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

Show(O:progress_objective)<reads>:message =
    O.GetProgress()
```
