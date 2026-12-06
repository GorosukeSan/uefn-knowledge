# float

> Summary: float
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# 組み込み型 float
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [IsFinite](IsFinite.md) (extension) | Returns `X` if `X` is finite. Fails if `X` is one of:` * `+Inf` * `-Inf` * `NaN` |
| [IsAlmostZero](IsAlmostZero.md) (extension) | Succeeds if `Val` is within `AbsoluteTolerance` of `0.0`. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Floor(-1.5), Round(±2.5), Int(-1.7), Floor(Inf), Floor(7/-3)` → `floor(-1.5)=-2 round(2.5)=2 round(-2.5)=-2 int(-1.7)=-1 floorInf=fail floor(7/-3)=-3`
- Partially verified (v44.00, in the editor): `1/0, -1/0, 0/0, Inf, NaN = NaN, overflow, and the display of 1/3` → `1/0=Inf -1/0=-Inf 0/0=NaN infLit=Inf nanEq=true big=Inf tiny=0.333333`
- Partially verified (v44.00, in the editor): `Boundary inputs: Round values in 0.5 steps (0.5 to 4.5, negative values), values around 2.5, and 5/2 and -7/2 made by calculation` → `round: 0.5=0 1.5=2 2.5=2 3.5=4 4.5=4 -0.5=0 -1.5=-2 -3.5=-4 2.4999999=2 2.5000001=3 computed(5/2)=2 computed(-7/2)=-4`
- Partially verified (v44.00, in the editor): `Compare with another function: Int with positive and negative values side by side with Floor / Ceil (if it truncates toward 0, it matches Ceil for negative values)` → `int: 1.7=1 -0.2=0 -1.7=-1 0.9999999=0 -0.9999999=0 2.0=2 -2.0=-2 | compare -1.7: floor=-2 ceil=-1 int=-1 | compare 1.7: floor=1 ceil=2 int=1`

## Specification
### Value ranges and special values
- 64-bit IEEE-754 double precision. The maximum value is `1.7976931348623157e308`. `Inf` and `NaN` can be written as constants of `/Verse.org/Verse`. `PiFloat` is also a constant.
- Dividing by 0 gives neither an error nor a failure (`1.0/0.0 = Inf`, `0.0/0.0 = NaN`). Overflow just gives Inf.
- **`NaN = NaN` holds** (the opposite of IEEE-754). `NaN <> NaN` is false. `NaN < 1.0`, `NaN > 1.0` and `NaN > Inf` are all false.
- -0.0 and 0.0 are not distinguished (`-0.0 = 0.0` holds, and the display is also `0.000000`). Many native functions normalize their arguments with `Extensionalize` (`X + 0.0`) to turn -0.0 into +0.0 before calculating (Sqrt, Tan, ArcTan(Y, X), Ln, the base of Pow).
### Related functions (/Verse.org/Verse)
| Kind | Function |
|---|---|
| Make an int (can fail) | [Round](../Verse/Round.md) (round half to even), [Floor](../Verse/Floor.md), [Ceil](../Verse/Ceil.md), [Int](../Verse/Int.md) (toward 0) |
| Checks | [IsFinite](IsFinite.md), [IsAlmostZero](IsAlmostZero.md), [IsAlmostEqual](../Verse/IsAlmostEqual.md) |
| Comparing / clamping | [Min](../Verse/Min.md), [Max](../Verse/Max.md), [Clamp](../Verse/Clamp.md), [Sgn](../Verse/Sgn.md), `Abs` |
| Trigonometric (radians) | [Sin](../Verse/Sin.md), [Cos](../Verse/Cos.md), [Tan](../Verse/Tan.md), [ArcSin](../Verse/ArcSin.md), [ArcCos](../Verse/ArcCos.md), [ArcTan](../Verse/ArcTan.md) |
| Hyperbolic functions | [Sinh](../Verse/Sinh.md), [Cosh](../Verse/Cosh.md), [Tanh](../Verse/Tanh.md), [ArSinh](../Verse/ArSinh.md), [ArCosh](../Verse/ArCosh.md), [ArTanh](../Verse/ArTanh.md) |
| Exponent and logarithm | [Exp](../Verse/Exp.md), [Ln](../Verse/Ln.md), [Log](../Verse/Log.md), [Pow](../Verse/Pow.md), [Sqrt](../Verse/Sqrt.md) |
| Interpolation | [Lerp](../Verse/Lerp.md) |
| String | [ToString](../Verse/ToString.md) (`%f` format, 6 digits) |
### Converting to and from int
- int → float: `I * 1.0` (there is an int × float `*`). `I + 0.0` is a type error (→ [operator_add](../Verse/operator_add.md)).
- float → int: Round / Floor / Ceil / Int (all `<decides>`; they fail for NaN and Inf, and give a runtime error beyond ±2^63).
- For inputs outside the domain, most functions return NaN / Inf rather than failing (Sqrt(-1), Ln(0), ArCosh(0.5), etc.). The exceptions are ArcSin and ArcCos, which clamp the input to [-1, 1].

## Notes
- Round rounds half to even (2.5 → 2, -2.5 → -2), and Int truncates toward 0 (-1.7 → -1).
- Whether something is NaN can be checked with `X = NaN` (the `X != X` of other languages cannot be used). Whether it is finite can be checked with `X.IsFinite[]`.
- Dividing by 0 does not cause an error, so NaN and Inf can spread unnoticed. Conversion to int (Round, etc.) fails, which stops it before that.
