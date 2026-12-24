# color_block

> Summary: A rectangle filled with one color. Use it for text backgrounds, a sheet that darkens the screen, borders, and health or charge gauges.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
It builds panels and gauges from just a color and a size, with no image to prepare. When you need a pattern or rounded corners, switch to [texture_block](../texture_block/README.md), which shows an image.

It cannot hold children. To put text on it, stack a `color_block` and then the text in an [overlay](../overlay/README.md).

## How to use it
A gauge is two blocks, a background and a fill, where only the width of the fill changes.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# Shows a gauge that grows to the right over 5 seconds after a button press
charge_gauge_device := class(creative_device):
    @editable
    ChargeButton:button_device = button_device{}

    GaugeWidth:float = 400.0
    GaugeHeight:float = 24.0
    ChargeSeconds:float = 5.0

    OnBegin<override>()<suspends>:void =
        ChargeButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{Charge(PlayerUI)}

    Charge(PlayerUI:player_ui)<suspends>:void =
        Back := color_block:
            DefaultColor := NamedColors.Black
            DefaultOpacity := 0.6
            DefaultDesiredSize := vector2{X := GaugeWidth, Y := GaugeHeight}
        Fill := color_block:
            DefaultColor := NamedColors.SkyBlue
            DefaultDesiredSize := vector2{X := 0.0, Y := GaugeHeight}
        Gauge := overlay:
            Slots := array:
                overlay_slot{Widget := Back}
                # Aligned left, it grows to the right as its width changes
                overlay_slot{Widget := Fill, HorizontalAlignment := horizontal_alignment.Left}
        Root := PlaceOnScreen(Gauge)
        PlayerUI.AddWidget(Root)
        defer:
            PlayerUI.RemoveWidget(Root)

        StartTime := GetSimulationElapsedTime()
        loop:
            Ratio := Clamp((GetSimulationElapsedTime() - StartTime) / ChargeSeconds, 0.0, 1.0)
            Fill.SetDesiredSize(vector2{X := GaugeWidth * Ratio, Y := GaugeHeight})
            if (Ratio >= 1.0):
                break
            Sleep(0.0)
        Fill.SetColor(NamedColors.Gold)
        Sleep(1.0)

    # The canvas decides where it goes on the screen
    PlaceOnScreen(Content:widget):canvas =
        Point := vector2{X := 0.5, Y := 1.0}
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := Point, Maximum := Point}
                    Alignment := Point
                    Offsets := margin{Top := -200.0}
                    SizeToContent := true
                    Widget := Content
```

`SetDesiredSize` takes pixels, not a ratio, so the full width is multiplied by the ratio. The ratio is first limited to 0.0 to 1.0 with `Clamp`, because this function does not round or limit anything. Even negative values are stored as they are, so keeping the range is up to you.

Aligning the slot of `Fill` to the left decides the direction of growth. Without it the block is centered and grows both ways.

## Behavior and notes
### Where the size matters
With nothing specified you get an opaque white 32×32 square. This desired size is used when the container fits itself to the widget: a canvas slot with `SizeToContent := true`, or a slot that is not `Fill`. In a `Fill` slot, or a canvas slot with a fixed size, the block stretches to the container and `SetDesiredSize` has no visible effect.

So use `Fill` for a background that follows its text, and avoid `Fill` for a gauge whose width you control.

### Do not read the color to decide what to do
`GetColor` returns the value converted to the ACES 2065-1 color space. After setting `NamedColors.Red` it reads about (0.44, 0.09, 0.02), not (1, 0, 0). Instead of asking "is it red now", branch on the value that decided the color, such as the remaining health.

## Declaration
```verse
# A solid color widget.
color_block<native><public> := class<final>(widget):
    # The color of the widget. Used only during initialization of the widget and not modified by SetColor.
    DefaultColor<native><public>:color = external {}

    # The opacity of the widget. Used only during initialization of the widget and not modified by SetOpacity.
    DefaultOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}

    # The size this widget desired to be displayed in. Used only during initialization of the widget and not modified by SetDesiredSize.
    DefaultDesiredSize<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Sets the widget's color.
    SetColor<native><public>(InColor:color):void

    # Gets the widget's color.
    GetColor<native><public>():color

    # Sets the widgets's opacity.
    SetOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void

    # Gets the widget's opacity.
    GetOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}

    # Sets the size this widget desired to be displayed in.
    SetDesiredSize<native><public>(InDesiredSize:(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the size this widget desired to be displayed in.
    GetDesiredSize<native><public>():(/UnrealEngine.com/Temporary/UI:)vector2
```

## Fields
| Field | Description |
| --- | --- |
| `DefaultColor` | Color at creation. White by default. |
| `DefaultOpacity` | Opacity at creation. 0.0 is transparent, 1.0 (default) is opaque. |
| `DefaultDesiredSize` | Desired size at creation, in px. 32×32 by default. |

## Functions
| Function | Description |
| --- | --- |
| `SetColor` | Changes the color. |
| `GetColor` | Returns the color as ACES 2065-1 values. |
| `SetOpacity` | Changes the opacity (0.0 to 1.0). |
| `GetOpacity` | Returns the opacity. |
| `SetDesiredSize` | Changes the desired size in px. Values are not limited. |
| `GetDesiredSize` | Returns the desired size, not the size actually drawn on screen. |

## Related
- [Progress bar sample](../../../uefn/06_Samples/ProgressBarHud.md)
- [overlay](../overlay/README.md)
- [Layering and blocking](../../../uefn/03_UI_Presentation/WidgetLayeringAndVisibility.md)
