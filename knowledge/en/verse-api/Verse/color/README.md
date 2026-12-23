# color

> Summary: Represents colors as RGB triples in the ACES 2065-1 color space. Component values are linear (i.e. `*gamma* = 1.0`).
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Colors`

## Declaration
```verse
@import_as("/*.FVColor")
# Represents colors as RGB triples in the ACES 2065-1 color space.
# Component values are linear (i.e. `*gamma* = 1.0`).
color<native><public> := struct<concrete><computes><persistable><uht_comparable>:
    @editable
    # Red component of this `color`.
    R<native><predicts><public>:float = external {}

    @editable
    # Green component of this `color`.
    G<native><predicts><public>:float = external {}

    @editable
    # Blue component of this `color`.
    B<native><predicts><public>:float = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `R` `@editable` | `R<native><predicts><public>:float = external {}` | Red component of this `color`. |
| `G` `@editable` | `G<native><predicts><public>:float = external {}` | Green component of this `color`. |
| `B` `@editable` | `B<native><predicts><public>:float = external {}` | Blue component of this `color`. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default of color{}, ACES values of White, Red and sRGB 0.5 gray, and the = comparison of White and MakeColorFromSRGB(1,1,1)` → `default=(R=0.000000,G=0.000000,B=0.000000) white=(R=1.000018,G=0.999926,B=0.999927) red=(R=0.439638,G=0.089699,B=0.017510) srgbHalf=(R=0.214045,G=0.214025,B=0.214025) eq=true`
