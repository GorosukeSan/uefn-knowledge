# objective.CanActivate

> Summary: Succeeds if this objective may be activated; the default succeeds. Veto by returning errors.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Progression`

## Declaration
```verse
# Succeeds if this objective may be activated; the default succeeds.
# Veto by returning errors.
CanActivate<native><native_callable><public>()<reads>:result(void, []objective_error)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default CanActivate → override it to refuse and Activate` → `default=ok vetoed=error(1;) activate=error(1;) state=Inactive log=[] activateEv=0 deactivateEv=0 completeEv=0 progressEv=0`

## Example
```verse
using { /Verse.org/Progression }
using { /Verse.org/Simulation }

locked_error := class(objective_error){}

canactivate_example := class(objective):
    Veto:locked_error = locked_error{}
    var Unlocked:logic = false

    # 解除されるまで開始を拒否する
    CanActivate<override>()<reads>:result(void, []objective_error) =
        if (Unlocked?):
            MakeSuccess()
        else:
            MakeError(array{Veto})

TryStart(O:objective)<transacts>:void =
    if (O.CanActivate().GetSuccess[]):
        O.Activate()
```
