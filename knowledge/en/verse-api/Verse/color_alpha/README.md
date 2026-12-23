# color_alpha

> Summary: Represents colors as RGB triples in the ACES 2065-1 color space with an additional alpha channel A. This reasons about the `Color` and alpha (`A`) as separate concepts instead of as a single concept. All values are stored strictly as unopinionated floats but, when interpreted as a color with alpha, ranges for `A` are `0.0` (transparent) to `1.0` (opaque). Color values are not premultiplied. Component values are linear (i.e. `*gamma* = 1.0`).
> Applies to: UEFN v44.10 | Module: `/Verse.org/Colors`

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

- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Color` `@editable` | `Color<native><predicts><public>:color = external {}` | `Color` component of this `color_alpha`. |
| `A` `@editable` | `A<native><predicts><public>:float = external {}` | Alpha component of this `color_alpha`. |

## Behavior in the editor
- v44.00: `Default of color_alpha{} and MakeColorAlpha(1,0.5,0) (A omitted)` → `default=(Color=(R=0.000000,G=0.000000,B=0.000000),A=0.000000) made=(Color=(R=1.000000,G=0.500000,B=0.000000),A=1.000000)`
- v44.00: `A of color_alpha{} / with only Color specified / MakeColorAlpha (A omitted) / MakeColorAlpha (?A := 0.25)` → `default_A=0.000000 onlyColor_A=0.000000 make_A=1.000000 makeExplicit_A=0.250000`
- v44.10: `A` of the same four → `0.0 / 0.0 / 1.0 / 0.25` in a session without the Verse VM, `1.0 / 1.0 / 1.0 / 0.25` in a session with it

## Notes
- v44.10: the default `A` of `color_alpha{}` and `color_alpha{Color := ...}` is 0.0 in sessions that do not use the Verse VM and 1.0 in sessions that do. When A is omitted in `MakeColorAlpha(R, G, B)`, it is 1.0 on both. Always write A.
