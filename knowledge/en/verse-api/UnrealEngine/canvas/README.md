# canvas

> Summary: A container that places widgets anywhere on the screen. Use it to decide where HUD parts go: score at the top right, a warning in the center.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
Use it to position things relative to the edges or center of the screen. Do not lay out neighboring widgets by coordinates as well, or they overlap as soon as a text gets longer. Let [stack_box](../stack_box/README.md) line things up and [overlay](../overlay/README.md) put them on a background, then place the finished block on one `canvas`.

## How to use it
Write "where" and "what" in a [canvas_slot](../canvas_slot/README.md), pass it to `AddWidget`, and add the `canvas` to the [player_ui](../player_ui/README.md). This example keeps an area name at the top left and adds a warning at the top center for 3 seconds when a button is pressed.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# Keeps the area name at the top left, and adds a warning at the top center for 3 seconds
# Only for players present at the start
area_hud_device := class(creative_device):
    @editable
    AlarmButton:button_device = button_device{}

    AreaText<localizes>:message = "Storage Level"
    AlarmText<localizes>:message = "The alarm is ringing"

    OnBegin<override>()<suspends>:void =
        for:
            Player : GetPlayspace().GetPlayers()
            PlayerUI := GetPlayerUI[Player]
        do:
            Root := canvas{}
            Root.AddWidget(MakeSlot(MakeLabel(AreaText, NamedColors.White), 0.0, 0.0, 40.0, 40.0))
            PlayerUI.AddWidget(Root)
            spawn{AlarmLoop(Root)}

    AlarmLoop(Root:canvas)<suspends>:void =
        Alarm := MakeLabel(AlarmText, NamedColors.Red)
        loop:
            AlarmButton.InteractedWithEvent.Await()
            Root.AddWidget(MakeSlot(Alarm, 0.5, 0.0, 0.0, 160.0))
            Sleep(3.0)
            Root.RemoveWidget(Alarm)

    MakeLabel(Text:message, TextColor:color):text_block =
        text_block{DefaultText := Text, DefaultTextColor := TextColor}

    # X, Y: which point of the screen and widget to match (0.0 to 1.0). Right, Down: offset from it in px
    MakeSlot(Content:widget, X:float, Y:float, Right:float, Down:float):canvas_slot =
        Point := vector2{X := X, Y := Y}
        canvas_slot:
            Anchors := anchors{Minimum := Point, Maximum := Point}
            Alignment := Point
            Offsets := margin{Left := Right, Top := Down}
            SizeToContent := true
            Widget := Content
```

`Anchors` is the point on the screen to measure from, and `Alignment` is the point of the widget that goes there. Giving both the same value keeps widgets from sticking out at the screen edge. `Offsets` moves the widget from that point, in pixels on a 1080p screen.

The `canvas` can stay on screen while its contents are added and removed. The warning is created once outside the loop and reused.

## Behavior and notes
### Front and back
Within one `canvas`, a slot with a larger `ZOrder` is drawn in front. For screens that stack a dialog on a menu, leave gaps such as 0, 50 and 100 so something can be inserted later ([layering](../../../uefn/03_UI_Presentation/WidgetLayeringAndVisibility.md)).

### Slots is only for creation
You can also create it with contents: `canvas{Slots := array{...}}`. `Slots` holds only that initial value and does not change with `AddWidget` or `RemoveWidget`. Keep widgets you will remove in a variable.

For a widget added with `AddWidget`, its `GetParentWidget[]` tells you whether it is inside. In a v44.00 test, `GetParentWidget[]` failed for a widget passed through `Slots`, so use `AddWidget` for any widget you want to check later.

### Remove the same widget you added
Pass `RemoveWidget` the very widget you added. A widget already removed, or never added, causes no error and nothing happens (v44.00). If something does not disappear, check that you are not passing a newly created copy.

## Declaration
```verse
# Canvas is a container widget that allows for arbitrary positioning of widgets in the canvas' slots.
canvas<native><public> := class<final>(widget):
    # The child widgets of the canvas. Used only during initialization of the widget and not modified by Add/RemoveWidget.
    Slots<native><public>:[]canvas_slot = external {}

    # Adds a new child slot to the canvas.
    AddWidget<native><public>(Slot:canvas_slot):void

    # Removes a slot containing the given widget.
    RemoveWidget<native><public>(Widget:widget):void
```

## Fields
| Field | Description |
| --- | --- |
| `Slots` | Contents at creation. Later additions and removals are not reflected. |

## Functions
| Function | Description |
| --- | --- |
| `AddWidget` | Adds a widget at the position in the slot. Also works while on screen. |
| `RemoveWidget` | Removes the given widget. |

## Related
- [canvas_slot](../canvas_slot/README.md)
- [UI without a Widget Blueprint](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
- [Score HUD sample](../../../uefn/06_Samples/ScoreHud.md)
