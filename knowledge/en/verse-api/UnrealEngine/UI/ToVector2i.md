# UI.ToVector2i

> Summary: Makes a `vector2i` by component-wise truncation of `V` to `ints`s.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Makes a `vector2i` by component-wise truncation of `V` to `ints`s.
(/UnrealEngine.com/Temporary/UI:)ToVector2i<public>(V:(/UnrealEngine.com/Temporary/UI:)vector2)<decides><reads>:(/UnrealEngine.com/Temporary/UI:)vector2i = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(2.7,-2.7) / (0.4,-0.9)` → `pos=(X=2,Y=-2) small=(X=0,Y=0)`
- Partially verified (v44.00, in the editor): `ToVector2i[(NaN, 0)] (it may halt, so run it last)` → `nan=fail` — when (1e30, 0) was passed, it did not fail; the session stopped with ErrRuntime_IntegerBoundsExceeded

## Notes
- v44.00: passing a value that does not fit in an int (1e30) did not cause a failure of `<decides>`; the session stopped with `ErrRuntime_IntegerBoundsExceeded`. Check the range before calling.

## Example
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Simulation }

Snap(V:vector2)<reads>:?vector2i =
    # NaN や範囲外の値では失敗する
    if (Cell := ToVector2i[V]):
        option{Cell}
    else:
        false
```
