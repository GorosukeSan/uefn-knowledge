# canvas_slot

> Summary: Settings that decide where on the screen, and how large, a widget appears inside a [canvas](../canvas/README.md). Use it for things in a corner, in the center or across the whole screen.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## How placement works
Three settings together decide the position.

1. `Anchors` picks the reference point on the screen as a fraction (top left is 0, 0 and bottom right is 1, 1)
2. `Offsets` gives the distance from that point and the size
3. `Alignment` picks which point of the widget sits on the reference, also as a fraction

For the top right, put the reference at the top right of the screen, match the top right of the widget to it, and shift it slightly inward. Coordinates counted from the top left drift away from the edge when the aspect ratio changes. Written this way, the widget stays at the edge.

| Place | `Anchors` (minimum and maximum) | `Alignment` | `Left` and `Top` of `Offsets` |
| --- | --- | --- | --- |
| Top left | (0, 0) | (0, 0) | Positive moves inward |
| Top right | (1, 0) | (1, 0) | `Left` negative, `Top` positive |
| Center | (0.5, 0.5) | (0.5, 0.5) | 0 |
| Bottom center | (0.5, 1) | (0.5, 1) | `Top` negative |

One unit is one pixel on a 1920x1080 screen. X is positive to the right and Y downward, so moving up takes a negative value.

## How to use it
This device dims the whole screen and places items at the top left, top right and bottom center.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

ScoreText<localizes>:message = "Score 1200"
TimeText<localizes>:message = "Time 1:30"

corner_hud_device := class(creative_device):

    @editable
    ShowButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        ShowButton.InteractedWithEvent.Subscribe(OnPressed)

    # Shown separately per player, so nobody waits while another player is looking
    OnPressed(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{ShowHud(PlayerUI)}

    ShowHud(PlayerUI:player_ui)<suspends>:void =
        Hud := MakeHud()
        PlayerUI.AddWidget(Hud)
        defer:
            PlayerUI.RemoveWidget(Hud)
        Sleep(5.0)

    MakeHud():canvas =
        canvas:
            Slots := array:
                # Whole screen: no gap on any side
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.0, Y := 0.0}, Maximum := vector2{X := 1.0, Y := 1.0}}
                    Offsets := margin{}
                    SizeToContent := false
                    Widget := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.4}
                # 40 right and 40 down from the top left
                canvas_slot:
                    Offsets := margin{Left := 40.0, Top := 40.0}
                    ZOrder := 1
                    Widget := text_block{DefaultText := ScoreText, DefaultTextColor := NamedColors.White}
                # 40 left and 40 down from the top right
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 1.0, Y := 0.0}, Maximum := vector2{X := 1.0, Y := 0.0}}
                    Alignment := vector2{X := 1.0, Y := 0.0}
                    Offsets := margin{Left := -40.0, Top := 40.0}
                    ZOrder := 1
                    Widget := text_block{DefaultText := TimeText, DefaultTextColor := NamedColors.White}
                # A bar 600 wide and 24 high at the bottom center
                canvas_slot:
                    Anchors := anchors{Minimum := vector2{X := 0.5, Y := 1.0}, Maximum := vector2{X := 0.5, Y := 1.0}}
                    Alignment := vector2{X := 0.5, Y := 1.0}
                    Offsets := margin{Top := -60.0, Right := 600.0, Bottom := 24.0}
                    SizeToContent := false
                    ZOrder := 1
                    Widget := color_block{DefaultColor := NamedColors.Orange}
```

The dimming `color_block` has its anchors at (0, 0) and (1, 1), so it stretches across the screen. When stretched, `Offsets` are gaps from the four edges, and all zeros reach the edges.

If counting position and size from the top left is enough, [MakeCanvasSlot](../UI/MakeCanvasSlot.md) is shorter. Write `canvas_slot` directly only for things attached to the right or bottom.

## Choosing the size
With `SizeToContent` set to `true`, text and images appear at the size they ask for. With `false`, `Right` of `Offsets` is the width and `Bottom` the height. The names suggest coordinates of the far edges, but with a single reference point they are sizes.

It is `true` when omitted. If a size you wrote has no effect, check for a missing `SizeToContent := false`.

## Behavior and notes
- `ZOrder` is the order within the same `canvas`, with higher values in front. The order relative to other widgets on the screen comes from `ZOrder` in [player_ui_slot](../player_ui_slot/README.md).
- For text that grows when translated, leave the size open with `SizeToContent` set to `true`.
- To line things up, put them in a [stack_box](../stack_box/README.md) and place that one box. It is easier to extend than writing coordinates for each item.

## Declaration
```verse
# Slot for a canvas widget.
canvas_slot<native><public> := struct:
    # The border for the margin and how the widget is resized with its parent.
    # Values are defined between 0.0 and 1.0.
    Anchors<native><public>:anchors = external {}

    # The offset that defined the size and position of the widget.
    # When the anchors are well defined, the Offsets.Left represent the distance in pixels from the Anchors Minimum.X, the Offsets.Bottom represent the distance in pixel from the Anchors Maximum.Y, effectively controlling the desired widget size. When the anchors are not well defined, the Offsets.Left and Offsets.Top represent the widget position and Offsets.Right and Offset.Bottom represent the widget size.
    Offsets<native><public>:margin = external {}

    # When true we use the widget's desired size. The size calculated by the Offsets is ignored.
    SizeToContent<native><public>:logic = external {}

    # Alignment is the pivot/origin point of the widget.
    # Starting in the upper left at (0.0,0.0), ending in the lower right at (1.0,1.0).
    Alignment<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Z Order of this slot relative to other slots in this canvas panel.
    # Higher values are rendered last (and so they will appear to be on top)
    ZOrder<native><public>:type {_X:int where 0 <= _X, _X <= 2147483647} = external {}

    # The widget assigned to this slot.
    Widget<native><public>:widget
```

## Related
- [anchors](../anchors/README.md)
- [margin](../margin/README.md)
- [Building UI in Verse only](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
