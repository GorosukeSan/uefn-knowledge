# SpatialMath.prefix'-'

> Summary: Makes a `vector3` by inverting the signs of `Operand`.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Makes a `vector3` by inverting the signs of `Operand`.
(/Verse.org/SpatialMath:)prefix'-'<public>(Operand:vector3)<computes><predicts>:vector3 = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Specification
- `-vector3{}` is displayed as `0.000000` in the UEFN editor (it does not become `-0.000000`). When compared with `=`, it matches `vector3{}`.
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
- Partially verified (v44.00, in the editor): `-(1,2,3) and -(0,0,0)` → `neg=(L=-1.000000,U=-2.000000,F=-3.000000) negZero=(L=0.000000,U=0.000000,F=0.000000)`
- Verified (v44.00, in the editor; agrees with hand calculations such as the formula D - 2(D·N)N): `Compare ReflectVector with D - 2(D·N)N. Angle and vector of the identity rotation; -V and 0 - V` → `reflect=1 identity vector=1 angle=1 neg=1`

## Notes
- It only reverses the direction; the length does not change.

## Example
```verse
using { /Verse.org/SpatialMath }

Midpoint(A:vector3, B:vector3)<computes>:vector3 = (A + B) / 2.0
Offset(A:vector3, Dir:vector3, Dist:float)<computes>:vector3 = A + Dir * Dist
Flip(V:vector3)<computes>:vector3 = -V
ScaleEach(V:vector3, S:vector3)<computes>:vector3 = V * S
Delta(A:vector3, B:vector3)<computes>:vector3 = B - A
```
