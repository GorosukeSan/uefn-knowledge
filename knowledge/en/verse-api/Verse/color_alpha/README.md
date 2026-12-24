# color_alpha

> Summary: A [color](../color/README.md) together with an opacity `A`, from `0.0` (transparent) to `1.0` (opaque).
> Applies to: UEFN v44.10 | Module: `/Verse.org/Colors`

## How to use it
Use it to pass a translucent color around as one value, and to compute the result of layering colors. This builds a panel whose color is the base with a faint red laid over it.

(type-checked, v44.10)
```verse
using { /Verse.org/Colors }
using { /UnrealEngine.com/Temporary/UI }

# A panel in the base color with a faint red over it
MakeDangerPanel(Base:color)<transacts><decides>:color_block =
    Tint := MakeColorAlpha(1.0, 0.1, 0.1, ?A := 0.4)
    Opaque := MakeColorAlpha(Base.R, Base.G, Base.B)
    Mixed := Over[Tint, Opaque]
    color_block{DefaultColor := Mixed.Color}
```

`Over[top, bottom]` returns the color you see when one is laid over the other. It fails only when `A` is `0.0` on both.

UI widgets take the color and the opacity separately. Their opacity type is limited to 0 to 1, so passing `A` directly does not compile. Pass only `Color`, or write the opacity as a literal number.

## Behavior and notes
Always write `A`. When it is left out, as in `color_alpha{Color := ...}`, it was `0.0` in v44.10 sessions without the Verse VM and `1.0` in sessions with it. In the first case the color is invisible.

`MakeColorAlpha(R, G, B)` without `A` gives `1.0` in both, so it is the safer way to build one from components.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
@import_as("/*.FVColorAlpha")
# Represents colors as RGB triples in the ACES 2065-1 color space with an additional alpha channel A.
# This reasons about the `Color` and alpha (`A`) as separate concepts instead of as a single concept.
# All values are stored strictly as unopinionated floats but, when interpreted as a color with alpha,
# ranges for `A` are `0.0` (transparent) to `1.0` (opaque). Color values are not premultiplied.
# Component values are linear (i.e. `*gamma* = 1.0`).
color_alpha<native><public> := struct<concrete><computes><persistable><uht_comparable>:
    @editable
    # `Color` component of this `color_alpha`.
    Color<native><predicts><public>:color = external {}

    @editable
    # Alpha component of this `color_alpha`.
    A<native><predicts><public>:float = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Color` | `color` | The color |
| `A` | `float` | Opacity from `0.0` to `1.0` |

## Related
- [color](../color/README.md)
- [Colors](../Colors/README.md)
