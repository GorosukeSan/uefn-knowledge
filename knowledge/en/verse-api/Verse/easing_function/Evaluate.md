# easing_function.Evaluate

> Summary: easing_function.Evaluate
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph/KeyframedMovement`

## Declaration
```verse
Evaluate<native><public>(Input:float):float
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- v44.00: `Evaluate five kinds of easing at 0.25 (and linear at 1.5)` → `linear(0.25)=0.250000 ease(0.25)=0.408511 in(0.25)=0.093465 out(0.25)=0.378138 inout(0.25)=0.129162 linear(1.5)=1.000000`

## Example
```verse
using { /Verse.org/SceneGraph/KeyframedMovement }

# Evaluate just 3 points into an array
Sample(E:easing_function):[]float =
    array{E.Evaluate(0.0), E.Evaluate(0.5), E.Evaluate(1.0)}
```
