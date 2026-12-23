# SpatialMath.operator'+'

> Summary: Makes a `vector3` by component-wise addition of `Left` and `Right`.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/SpatialMath`

## Declaration
```verse
# Makes a `vector3` by component-wise addition of `Left` and `Right`.
(/Verse.org/SpatialMath:)operator'+'<public>(Left:vector3, Right:vector3)<computes><predicts>:vector3 = external {}
```

## Properties (from the declaration)
- `<computes>`: pure computation

## Specification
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
- Partially verified (v44.00, in the editor): `(1,2,3) + (10,20,30) (in L,U,F order)` → `(L=11.000000,U=22.000000,F=33.000000)`

## Notes
- The `/UnrealEngine.com` version is [UnrealEngine/SpatialMath/operator_add](../../UnrealEngine/SpatialMath/operator_add.md). The two SpatialMath vector3 types are different types and cannot be mixed in addition (to convert, use [FromVector3](../../UnrealEngine/SpatialMath/FromVector3.md)).

## Example
```verse
using { /Verse.org/SpatialMath }

Midpoint(A:vector3, B:vector3)<computes>:vector3 = (A + B) / 2.0
Offset(A:vector3, Dir:vector3, Dist:float)<computes>:vector3 = A + Dir * Dist
Flip(V:vector3)<computes>:vector3 = -V
ScaleEach(V:vector3, S:vector3)<computes>:vector3 = V * S
Delta(A:vector3, B:vector3)<computes>:vector3 = B - A
```
