# Verse（モジュール直下の関数・値）

> 要約: Verse のモジュール `Verse`。UTC 1970年1月1日からの経過秒数を返すグローバルなクロック `SecondsSinceEpochClock` と、円周率 `PiFloat` を持つ。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 値
| 名前 | 宣言 | digest の説明 |
| --- | --- | --- |
| `SecondsSinceEpochClock` | `SecondsSinceEpochClock<public>:clock = external {}` | Globally accessible clock object that returns the number of seconds  January 1, 1970 UTC, ignoring leap seconds. |
| `PiFloat` | `PiFloat<public>:float = external {}` | Pi, the ratio of the circumference of a circle to its diameter. |

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Concatenate](Concatenate.md) | Makes a flattened `array` by concatenating the elements of `Arrays`. |
| [MakeClassifiableSubset](MakeClassifiableSubset.md) | Constructs a `classifiable_subset` containing the `InElements`. |
| [operator'+'](operator_add.md) | Returns a new set that is the union of all elements in `InSetL` set and `InSetR`. |
| [ToDiagnostic](ToDiagnostic.md) | Converts any Verse value into an opaque diagnostic message. |
| [Err](Err.md) | Halts the Verse runtime with error `Message`. |
| [event](event.md) | A *recurring*, successively signaled event allowing a simple mechanism to coordinate between concurrent tasks. |
| [Ceil](Ceil.md) | Returns the smallest `int` that is greater than or equal to `Val`. Fails if `not IsFinite(Val)`. |
| [Floor](Floor.md) | Returns the largest `int` that is less than or equal to `Val`. Fails if `not IsFinite(Val)`. |
| [Round](Round.md) | Returns `Val` rounded to the nearest `int`. When the fractional part of `Val` is `0.5`, rounds to the nearest *even* `in |
| [Int](Int.md) | Returns the `int` that equals `Val` without the fractional part. Fails if `not IsFinite(val)`. |
| [ToString](ToString.md) | Makes a `string` representation of `Val`. |
| [GetSecondsSinceEpoch](GetSecondsSinceEpoch.md) | Returns the number of seconds since January 1, 1970 UTC, ignoring leap seconds. I.e, this function implements Unix time. |
| [listenable](listenable.md) | A parameterless interface combining `awaitable` and `subscribable`. |
| [Localize](Localize.md) | Makes a `string` by localizing `Message` based on the current `locale`. |
| [Join](Join.md) | Makes a `message` by concatenating `Separator` between the elements of `Messages`. |
| MakeLocalizableValue |  |
| MakeMessageInternal |  |
| MakeMessageLiteral |  |
| [Clamp](Clamp.md) | Constrains the value of `Val` between `A` and `B`. Robustly handles different argument orderings. Returns the median of |
| [Min](Min.md) | Returns the minimum of `X` and `Y`. |
| [Max](Max.md) | Returns the maximum of `X` and `Y`. |
| [Sqrt](Sqrt.md) | Returns the square root of `X` if `X >= 0.0`. Returns `NaN` if `X < 0.0`. |
| [Sin](Sin.md) | Returns the sine of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`. Returns `NaN` if `not IsFinit |
| [Cos](Cos.md) | Returns the cosine of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`. Returns `NaN` if `not IsFin |
| [Tan](Tan.md) | Returns the tangent of `X`, where `X` is interpreted as a value in radians, if `IsFinite[X]`. Returns `NaN` if `not IsFi |
| [ArcSin](ArcSin.md) | Returns the inverse sine (arcsine) of `X` as a value in radians if `-1.0 <= X <= 1.0`. |
| [ArcCos](ArcCos.md) | Returns the inverse cosine (arccosine) of `X` as a value in radians if `-1.0 <= X <= 1.0`. |
| [ArcTan](ArcTan.md) | Returns the inverse tangent (arctangent) of `X` as a value in radians such that:`-PiFloat/2.0 <= ArcTan(x) <= PiFloat/2. |
| [Sinh](Sinh.md) | Returns the hyperbolic sine of `X`. |
| [Cosh](Cosh.md) | Returns the hyperbolic cosine of `X`. |
| [Tanh](Tanh.md) | Returns the hyperbolic tangent of `X`. |
| [ArSinh](ArSinh.md) | Returns the inverse hyperbolic sine of `X` if `IsFinite(X)`. |
| [ArCosh](ArCosh.md) | Returns the inverse hyperbolic cosine of `X` if `1.0 <= X`. |
| [ArTanh](ArTanh.md) | Returns the inverse hyperbolic tangent of `X` if `IsFinite(X)`. |
| [Pow](Pow.md) | Returns `A` to the power of `B`. |
| [Quotient](Quotient.md) | Returns the quotient `X/Y` as defined by Euclidean division, i.e.: * `Quotient[X/Y] = Floor[X/Y]` when `Y > 0` * `Quotie |
| [Mod](Mod.md) | Returns the remainder of `X/Y` as defined by Euclidean division, i.e.: * `Mod[X,Y] = X - Quotient(X/Y)*Y` * `0 <= Mod[X, |
| [Exp](Exp.md) | Returns the natural exponent of `X`. |
| [Ln](Ln.md) | Returns the natural logarithm of `X`. |
| [Log](Log.md) | Returns the base `B` logarithm of `X`. |
| [Lerp](Lerp.md) | Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expe |
| [Sgn](Sgn.md) | Returns the sign of `Val`: * `1` if `Val > 0` * `0` if `Val = 0` * `-1` if `Val < 0` |
| [IsAlmostEqual](IsAlmostEqual.md) | Succeeds if `Val1` and `Val2` are within `AbsoluteTolerance` of each other. |
| [MakeSuccess](MakeSuccess.md) |  |
| [MakeError](MakeError.md) |  |
| [subscribable](subscribable.md) | A parameterless interface implemented by events that can be subscribed to. |
| [MakeProxyListenable](MakeProxyListenable.md) | Construct a new proxy listenable object by wrapping another listenable. |
| [Print](Print.md) | Writes `Message` to a dedicated `Print` log while displaying it in `Color` on the client screen for `Duration` seconds. |

## 仕様
- ページの状態: 確認済み ✅ 18、片側だけ確認 🔸 26、digest だけ 📝 1、`epic_internal` 🔒 3（2026-12-11 時点の目次の表）。

## 効果指定子の傾向（digest の宣言、59 件）

## 使い分けの目安
