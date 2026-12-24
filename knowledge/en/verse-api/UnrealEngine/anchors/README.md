# anchors

> Summary: Decides where on the screen the reference of a widget in a `canvas` lies, as fractions from 0 to 1. Pass it to `Anchors` of [canvas_slot](../canvas_slot/README.md).
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## How to use it
`Minimum` is the top left side and `Maximum` the bottom right side. With equal values the reference is a single point. With different values the widget stretches between them.

| `Minimum` | `Maximum` | Reference |
| --- | --- | --- |
| (0, 0) | (0, 0) | The top left point. The default |
| (0.5, 0.5) | (0.5, 0.5) | The center point |
| (1, 1) | (1, 1) | The bottom right point |
| (0, 0) | (1, 1) | Stretched over the whole screen |
| (0, 1) | (1, 1) | Stretched along the bottom edge |

This also changes the meaning of the `Offsets` you write next to it. For a single point, `Right` and `Bottom` are the width and height. In a stretched direction they are gaps from the edges ([margin](../margin/README.md)).

When stretching, set `SizeToContent` of the `canvas_slot` to `false`. It is `true` when omitted, and the widget would keep the size it asks for.

This part lays a band 80 high along the bottom of the screen.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }

MakeBottomBand<public>():canvas_slot =
    canvas_slot:
        Anchors := anchors{Minimum := vector2{X := 0.0, Y := 1.0}, Maximum := vector2{X := 1.0, Y := 1.0}}
        Offsets := margin{Top := -80.0, Bottom := 80.0}
        SizeToContent := false
        Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.7}
```

Horizontally it is stretched, so the left and right gaps are 0. Vertically it is a single point, so `Top` is the position and `Bottom` the height: it starts 80 above the bottom edge and is 80 high.

The range is 0 to 1. Values outside it do not cause a compile error, so watch for typos.

## Declaration
```verse
# The anchors of a `widget` determine its the position and sizing relative to its parent.
# `anchor`s range from `(0.0, 0.0)` (left, top) to `(1.0, 1.0)` (right, bottom).
anchors<native><public> := struct<concrete><computes>:
    # Holds the minimum anchors, (left, top). The valid range is between `0.0` and `1.0`.
    Minimum<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Holds the maximum anchors, (right, bottom). The valid range is between `0.0` and `1.0`.
    Maximum<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

## Related
- [canvas_slot (how placement works)](../canvas_slot/README.md)
