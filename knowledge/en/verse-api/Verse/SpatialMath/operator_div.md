# SpatialMath.operator'/'

> Summary: Makes a `vector3` by dividing the components of `Left` by `Right`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Makes a `vector3` by dividing the components of `Left` by `Right`.
(/Verse.org/SpatialMath:)operator'/'<public>(Left:vector3, Right:float)<computes><predicts>:vector3 = external {}

# Makes a `vector3` by component-wise division of `Left` by `Right`.
(/Verse.org/SpatialMath:)operator'/'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}
```

- Overloads: 2

## Properties (from the declaration)
- `<computes>`: pure computation

## Specification
- When dividing by 0: `0/0 = NaN`, `Positive/0 = Inf`, `negative/0 = -Inf` (IEEE 754). Execution does not stop.
- As of v43.12, `float / vector3` is not available (3509).
- List of vector3 operators:
| Operation | Left | Right | Result | Effect |
|---|---|---|---|---|
| `+` | vector3 | vector3 | Per-component sum | `<computes>` |
| `-` | vector3 | vector3 | Per-component difference | `<computes>` |
| `-` (prefix) | — | vector3 | Negates each component | `<computes>` |
| `*` | vector3 | vector3 | Component-wise product | `<computes>` |
| `*` | vector3 | float | Each component × the number | `<computes>` |
| `*` | float | vector3 | Number × each component | `<computes>` |
| `*` | vector3 | rotation | Rotates the vector | `<reads><converges>` |
| `*` | vector3 | transform | Scale → rotate → translate | `<reads>` |
| `*` | rotation | rotation | Composition of rotations | `<reads><converges>` |
| `/` | vector3 | float | Each component ÷ number | `<computes>` |
| `/` | vector3 | vector3 | Component-wise quotient | `<computes>` |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `(0,1,0)/0.0 and (0,4,0)/(1,2,1)` → `{Forward = NaN, Left = NaN, Up = Inf} {Forward = 0.000000, Left = 0.000000, Up = 2.000000}`

## Notes
- When you normalize by dividing by the length, NaN gets mixed in if the length is 0 (same as [MakeUnitVector](../vector3/MakeUnitVector.md)). Check the result with [IsFinite](../vector3/IsFinite.md), or remove 0 before dividing.
- A vector containing NaN matches itself with `=`, so `=` cannot detect it.

## Example
```verse
using { /Verse.org/SpatialMath }

# 割り算の結果が NaN / Inf なら失敗させる
SafeDiv(V:vector3, D:float)<computes><decides>:vector3 = (V / D).IsFinite[]
```
