# UI (module-level functions and values)

> Summary: UI (module-level functions and values)
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Functions
| Function | Description (digest) |
| --- | --- |
| [ReflectVector](ReflectVector.md) | Makes a `vector2` by inverting the `SurfaceNormal` component of `Direction`. Fails if `not SurfaceNormal.MakeUnitVector[ |
| [DotProduct](DotProduct.md) | Returns the dot product of `V1` and `V2`. |
| [Distance](Distance.md) | Returns the Euclidean distance between `V1` and `V2`. |
| [DistanceSquared](DistanceSquared.md) | Returns the squared Euclidean distance between `V1` and `V2`. |
| [Lerp](Lerp.md) | Used to linearly interpolate/extrapolate between `From` (when `Parameter = 0.0`) and `To` (when `Parameter = 1.0`). Expe |
| [ToString](ToString.md) | Makes a `string` representation of `V`. |
| [prefix'-'](prefix_sub.md) | Makes a `vector2` by inverting the signs of `Operand`. |
| [operator'+'](operator_add.md) | Makes a `vector2` by component-wise addition of `Left` and `Right`. |
| [operator'-'](operator_sub.md) | Makes a `vector2` by component-wise subtraction of `Right` from `Left`. |
| [operator'*'](operator_mul.md) | Makes a `vector2` by component-wise multiplication of `Left` and `Right`. |
| [operator'/'](operator_div.md) | Makes a `vector2` by dividing the components of `Left` by `Right`. |
| [ToVector2](ToVector2.md) | Makes a `vector2` by converting the components of `V` to `float`s. |
| [IsAlmostEqual](IsAlmostEqual.md) | Succeeds when each component of `V1` and `V2` are within `AbsoluteTolerance` of each other. |
| [Equals](Equals.md) | Makes a `vector2i` that is component-wise equal to `V1` and `V2`. Fails if any component of `V1` does not equal the corr |
| [ToVector2i](ToVector2i.md) | Makes a `vector2i` by component-wise truncation of `V` to `ints`s. |
| [GetPlayerUI](GetPlayerUI.md) | Returns the `player_ui` associated with `Player`. Fails if there is no `player_ui` associated with `Player`. |
| [MakeCanvasSlot](MakeCanvasSlot.md) | Make a canvas slot for fixed position widget. If Size is set, then the Offsets is calculated and the SizeToContent is se |
