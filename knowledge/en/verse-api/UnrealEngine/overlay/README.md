# overlay

> Summary: A container that stacks widgets in the same place. Use it to give text a background, put a number on a gauge, or add a border.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
Its main advantage is a background that grows with its contents. A [canvas](../canvas/README.md) can overlap widgets too, but then the background has a fixed pixel size and longer text runs past it. Build the text and background as an `overlay`, then use a `canvas` to position it on the screen.

## How to use it
This example shows a name plate for 3 seconds to whoever enters an area.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# Shows the name of the area just entered on a plate for 3 seconds
area_plate_device := class(creative_device):
    @editable
    Area:volume_device = volume_device{}

    AreaName<localizes>:message = "Lookout Hill"

    OnBegin<override>()<suspends>:void =
        Area.AgentEntersEvent.Subscribe(OnEnter)

    OnEnter(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{ShowPlate(PlayerUI)}

    ShowPlate(PlayerUI:player_ui)<suspends>:void =
        Root := PlaceOnScreen(MakePlate(AreaName))
        PlayerUI.AddWidget(Root)
        defer:
            PlayerUI.RemoveWidget(Root)
        Sleep(3.0)

    MakePlate(Text:message):overlay =
        Back := color_block{DefaultColor := NamedColors.Black, DefaultOpacity := 0.6}
        Label := text_block{DefaultText := Text, DefaultTextColor := NamedColors.White}
        overlay:
            Slots := array:
                # The first one is at the back
                overlay_slot:
                    Widget := Back
                    HorizontalAlignment := horizontal_alignment.Fill
                    VerticalAlignment := vertical_alignment.Fill
                overlay_slot:
                    Widget := Label
                    Padding := margin{Left := 32.0, Top := 12.0, Right := 32.0, Bottom := 12.0}

    # The canvas decides where it goes on the screen
    PlaceOnScreen(Content:widget):canvas =
        Point := vector2{X := 0.5, Y := 0.0}
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := Point, Maximum := Point}
                    Alignment := Point
                    Offsets := margin{Top := 120.0}
                    SizeToContent := true
                    Widget := Content
```

Widgets added later are drawn in front, so write the background first and the text second. The text and its `Padding` decide the size of the plate, and `Fill` stretches the background to that size.

Without `Fill` the background stays at its desired size in the center. A `color_block` is then a 32×32 square hidden behind the text, so check this first when a background seems to be missing.

## Behavior and notes
### Whatever is added last is in front
`AddWidget` appends, so a background added later covers the text. If a background comes and goes, include it from the start and switch it with `SetVisibility`. Removing one widget with `RemoveWidget` leaves the others in place.

### Adding a border
There is no border widget, so place a slightly larger rectangle behind. Put the border color at the back with `Fill` and the plate in front with a `Padding` of 4: the 4 px that show look like a border. Make the plate's background opaque, or the border color shows through all of it.

## Declaration
```verse
# Overlay is a container consisting of widgets stacked on top of each other.
overlay<native><public> := class<final>(widget):
    # The child widgets of the overlay. Used only during initialization of the widget and not modified by Add/RemoveWidget.
    Slots<native><public>:[]overlay_slot = external {}

    # Add a new child slot to the overlay. Slots are added at the end.
    AddWidget<native><public>(Slot:overlay_slot):void

    # Removes a slot containing the given widget
    RemoveWidget<native><public>(Widget:widget):void
```

## Fields
| Field | Description |
| --- | --- |
| `Slots` | Contents at creation, back to front. Later additions and removals are not reflected. |

## Functions
| Function | Description |
| --- | --- |
| `AddWidget` | Adds a widget in front of the others. |
| `RemoveWidget` | Removes only the given widget. |

## Related
- [overlay_slot](../overlay_slot/README.md)
- [color_block](../color_block/README.md)
- [Dialog box sample](../../../uefn/06_Samples/DialogBox.md)
