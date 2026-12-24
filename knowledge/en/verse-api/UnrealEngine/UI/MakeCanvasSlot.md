# UI.MakeCanvasSlot
> Summary: Makes the `canvas_slot` that places a widget on a `canvas`, from a position measured from the top left and an optional size.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
The anchors of the result are always the top left, (0, 0). That fits widgets placed a fixed number of pixels from the top left, and widgets you line up by calculation, such as a grid.

It cannot keep a widget at the center or the bottom right of the screen. For that, write a [canvas_slot](../canvas_slot/README.md) yourself and set `Anchors`.

## How to use it
Whether you pass `Size` changes how the size is decided.

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# Makes a label with a backdrop at the top left. The caller passes it to player_ui.AddWidget
MakeNameTag(NameText:message):canvas =
    Backdrop := color_block{DefaultColor := NamedColors.Black}
    Label := text_block{DefaultText := NameText, DefaultTextColor := NamedColors.White}
    BackdropSlot := MakeCanvasSlot(Backdrop, vector2{X := 40.0, Y := 40.0}, ?Size := vector2{X := 320.0, Y := 56.0})
    # Keep the left edge, center vertically on the backdrop
    LabelSlot := MakeCanvasSlot(Label, vector2{X := 56.0, Y := 68.0}, ?ZOrder := 1, ?Alignment := vector2{X := 0.0, Y := 0.5})
    canvas{Slots := array{BackdropSlot, LabelSlot}}
```

Text changes its length, so `Size` is left out and the slot fits its content (`SizeToContent` becomes `true`). The backdrop gets a fixed `Size` (`SizeToContent` is `false`).

Passing (0, 0) is not the same as leaving `Size` out. It means "the size is 0", and the slot does not fit its content.

`Alignment` decides which point of the widget lands on `Position`. It defaults to the top left, (0, 0); pass (0.5, 0.5) to think of the position as the center of the widget. A larger `ZOrder` is closer to the front, and the default is 0.

## Declaration
```verse
# Make a canvas slot for fixed position widget.
# If Size is set, then the Offsets is calculated and the SizeToContent is set to false.
# If Size is not set, then Right and Bottom are set to zero and are not used. The widget size will be automatically calculated. The SizeToContent is set to true.
# The widget is not anchored and will not move if the parent is resized.
# The Anchors is set to zero.
MakeCanvasSlot<native><public>(Widget:widget, Position:(/UnrealEngine.com/Temporary/UI:)vector2, ?Size:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}, ?ZOrder:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}, ?Alignment:(/UnrealEngine.com/Temporary/UI:)vector2 = external {})<computes>:canvas_slot
```

## Related
- [canvas_slot](../canvas_slot/README.md)
- [Laying out a grid (vector2)](../vector2/README.md)
