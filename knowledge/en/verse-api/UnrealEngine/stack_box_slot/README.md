# stack_box_slot

> Summary: Settings for one item in a [stack_box](../stack_box/README.md): its padding, its alignment and how much of the remaining space it gets.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Temporary/UI`

## How to use it
This example builds rows with a name on the left and a score on the right, and stacks them.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

PlainText<localizes>(Text:string):message = "{Text}"
ScoreNumber<localizes>(Score:int):message = "{Score}"

ranking_row := struct:
    Name:string
    Score:int

ranking_board_device := class(creative_device):

    @editable
    ShowButton:button_device = button_device{}

    OnBegin<override>()<suspends>:void =
        ShowButton.InteractedWithEvent.Subscribe(OnPressed)

    # Shown separately per player, so nobody waits while another player is looking
    OnPressed(Agent:agent):void =
        if (PlayerUI := GetPlayerUI[player[Agent]]):
            spawn{ShowBoard(PlayerUI)}

    ShowBoard(PlayerUI:player_ui)<suspends>:void =
        Board := MakeBoard()
        PlayerUI.AddWidget(Board)
        defer:
            PlayerUI.RemoveWidget(Board)
        Sleep(5.0)

    MakeBoard():canvas =
        Rows := array:
            ranking_row{Name := "Alpha", Score := 1200}
            ranking_row{Name := "Bravo", Score := 950}
            ranking_row{Name := "Charlie", Score := 80}
        RowSlots := for (Index -> Row : Rows):
            # Gap above the second and later rows
            TopGap := if (Index > 0) then 12.0 else 0.0
            stack_box_slot:
                HorizontalAlignment := horizontal_alignment.Fill
                VerticalAlignment := vertical_alignment.Top
                Padding := margin{Top := TopGap}
                Widget := MakeRow(Row)
        List := stack_box{Orientation := orientation.Vertical, Slots := RowSlots}
        # 400 wide, 200 high, at (100, 100) from the top left
        ListSlot := MakeCanvasSlot(List, vector2{X := 100.0, Y := 100.0}, ?Size := vector2{X := 400.0, Y := 200.0})
        canvas{Slots := array{ListSlot}}

    MakeRow(Row:ranking_row):stack_box =
        stack_box:
            Orientation := orientation.Horizontal
            Slots := array:
                # Takes the remaining width, aligned left
                stack_box_slot:
                    Distribution := option{1.0}
                    HorizontalAlignment := horizontal_alignment.Left
                    Widget := text_block{DefaultText := PlainText(Row.Name), DefaultTextColor := NamedColors.White}
                stack_box_slot:
                    Widget := text_block{DefaultText := ScoreNumber(Row.Score), DefaultTextColor := NamedColors.Yellow}
```

Only the slot of the name has `Distribution := option{1.0}`. The name takes the remaining width and pushes the score to the right edge.

The slots that stack the rows use `HorizontalAlignment := horizontal_alignment.Fill` to stretch each row across the board. Without it a row stays as wide as its text and sits in the center, so the right edges do not line up.

## Sharing the remaining space
`Distribution` is the share of what is left in the stacking direction.

| Code | Space it gets |
| --- | --- |
| Omitted (`false`) | As much as the widget asks for |
| One `option{1.0}` | All that is left |
| `option{1.0}` and `option{2.0}` | What is left, split 1 to 2 |

There has to be something left to share, so the `stack_box` itself needs a fixed width or height. In a `canvas_slot` with `SizeToContent` it shrinks to its content and nothing is left.

The alignments (`HorizontalAlignment`, `VerticalAlignment`) place the widget within the space it got.

## Behavior and notes
- Omitted alignments are `Center` in both directions (v44.00). Always write `Left` for a left-aligned list and `Fill` for rows that should stretch.
- For gaps between items, add `Padding` only on the top of the second and later items. The two ends then have no extra space.

## Declaration
```verse
# Slot for a stack_box widget
stack_box_slot<native><public> := struct:
    # The widget assigned to this slot.
    Widget<native><public>:widget

    # Horizontal alignment of the widget inside the slot.
    # This alignment is only applied after the layout space for the widget slot is created and determines the widget alignment within that space.
    HorizontalAlignment<native><public>:horizontal_alignment = external {}

    # Vertical alignment of the widget inside the slot.
    # This alignment is only applied after the layout space for the widget slot is created and determines the widget alignment within that space.
    VerticalAlignment<native><public>:vertical_alignment = external {}

    # Empty distance in pixels that surrounds the widget inside the slot. Assumes 1080p resolution.
    Padding<native><public>:margin = external {}

    # The available space will be distributed proportionally.
    # If not set, the slot will use the desired size of the widget.
    Distribution<native><public>:?float = external {}
```

## Related
- [horizontal_alignment](../horizontal_alignment/README.md)
- [vertical_alignment](../vertical_alignment/README.md)
- [margin](../margin/README.md)
