# camera_modifier.Evaluate

> Summary: camera_modifier.Evaluate
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
Evaluate<override><native_callable>(InValue:camera_state)<reads>:camera_state = external {}
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- Overriding base functions
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Evaluate with the base camera_modifier{} and a derived one that adds Up+100 (input Up=1)` → `base=(L=0.000000,U=1.000000,F=0.000000) shift=(L=0.000000,U=101.000000,F=0.000000)`
