# stack_box

> Summary: A container that lines widgets up vertically or horizontally: menu buttons, rows of a scoreboard, a name next to its price.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## When to use it
Each widget follows the size of the one before it, so you do not set coordinates one by one. It suits places where rows are added or texts get longer. To put things on top of each other use [overlay](../overlay/README.md); to put something at a fixed place on the screen use [canvas](../canvas/README.md).

For a table, build each row as a horizontal `stack_box` and put the rows in a vertical one.

## How to use it
Create it with an `Orientation`, then add widgets with a [stack_box_slot](../stack_box_slot/README.md). This example adds new messages at the bottom and removes the oldest once there are more than 5.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# One player's message log. New lines go to the bottom and the oldest are removed
message_log := class:
    List:stack_box = stack_box{Orientation := orientation.Vertical}
    MaxLines:int = 5
    var Lines:[]text_block = array{}

    Add(Text:message):void =
        Line := text_block{DefaultText := Text, DefaultTextColor := NamedColors.White, DefaultTextSize := 24.0}
        Slot := stack_box_slot:
            Widget := Line
            HorizontalAlignment := horizontal_alignment.Left
            Padding := margin{Bottom := 6.0}
        List.AddWidget(Slot)
        set Lines += array{Line}
        if:
            Lines.Length > MaxLines
            Oldest := Lines[0]
            Rest := Lines.RemoveElement[0]
        then:
            List.RemoveWidget(Oldest)
            set Lines = Rest

# Adds a line to everyone's log each time someone steps on the trigger. Only players present at the start get a log
message_log_device := class(creative_device):
    @editable
    CheckpointTrigger:trigger_device = trigger_device{}

    PassedText<localizes>(Runner:agent):message = "{Runner} passed"

    var Logs:[]message_log = array{}

    OnBegin<override>()<suspends>:void =
        for:
            Player : GetPlayspace().GetPlayers()
            PlayerUI := GetPlayerUI[Player]
        do:
            PlayerLog := message_log{}
            PlayerUI.AddWidget(PlaceOnScreen(PlayerLog.List))
            set Logs += array{PlayerLog}
        CheckpointTrigger.TriggeredEvent.Subscribe(OnPassed)

    OnPassed(MaybeAgent:?agent):void =
        if (Runner := MaybeAgent?):
            for (PlayerLog : Logs):
                PlayerLog.Add(PassedText(Runner))

    # The canvas decides where it goes on the screen
    PlaceOnScreen(Content:widget):canvas =
        Point := vector2{X := 0.0, Y := 0.5}
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := Point, Maximum := Point}
                    Alignment := Point
                    Offsets := margin{Left := 40.0}
                    SizeToContent := true
                    Widget := Content
```

`RemoveWidget` takes the widget itself, so the lines are remembered in `Lines` in the order they were added. When a line is removed, the ones below move up.

## Behavior and notes
### You can only add at the end
`AddWidget` always appends; there is no function to insert in the middle. To reorder, leave the rows in place and swap their text, or rebuild the `stack_box`.

### Alignment and width
Without an alignment in the slot, widgets are centered. For a list whose text should start at the same position, write `HorizontalAlignment := horizontal_alignment.Left`.

To share leftover width, set `Distribution` of the slot to `option{1.0}`. If only the name has it, the price takes just the width it needs and the name gets the rest, so prices line up on the right. The name is then centered in its wider slot, so also set `HorizontalAlignment` to `Left` there. There must be space to share, so make the outer slot `Fill`.

### Remove or hide
To make a row invisible for a while, use `SetVisibility` instead of removing it. With `Collapsed` the rows below close the gap; with `Hidden` the gap stays.

## Declaration
```verse
# Stack box is a container of a list of widgets stacked either vertically or horizontally.
stack_box<native><public> := class<final>(widget):
    # The child widgets of the stack box. Used only during initialization of the widget and not modified by Add/RemoveWidget.
    Slots<native><public>:[]stack_box_slot = external {}

    # The orientation of the stack box. Either stack widgets horizontal or vertical.
    Orientation<native><public>:orientation

    # Add a new child slot to the stack box. Slots are added at the end.
    AddWidget<native><public>(Slot:stack_box_slot):void

    # Removes a slot containing the given widget
    RemoveWidget<native><public>(Widget:widget):void
```

## Fields
| Field | Description |
| --- | --- |
| `Slots` | Contents at creation. Later additions and removals are not reflected. |
| `Orientation` | Direction, `orientation.Vertical` or `orientation.Horizontal`. It has no default, so always write it. |

## Functions
| Function | Description |
| --- | --- |
| `AddWidget` | Adds a widget at the end. |
| `RemoveWidget` | Removes the given widget and closes the gap. |

## Related
- [stack_box_slot](../stack_box_slot/README.md)
- [Leaderboard sample](../../../uefn/06_Samples/LeaderboardSort.md)
- [Choice menu sample](../../../uefn/06_Samples/ChoiceMenu.md)
