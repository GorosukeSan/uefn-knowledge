# text_block

> Summary: Displays text on the screen. Scores, timers and objectives in a HUD built with Verse alone are almost always this widget.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI`

## When to use it
Use it when you want to choose the color, size and shadow, or keep updating the text. To show a fixed sentence for a few seconds, [hud_message_device](../hud_message_device/README.md) takes less work.

This type itself only adds the shadow settings. Text, color, size and wrapping come from its base class, [text_base](../../UnrealEngine/text_base/README.md), and can be used directly on a `text_block`.

## How to use it
Fields starting with `Default` are the values at creation, and functions starting with `Set` change them later. This example updates everyone's text each time a key is found, and changes the sentence and color when all are found.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }
using { /Verse.org/Colors }
using { /Verse.org/Simulation }

# Shows how many keys were found on every screen, and changes color when all are found
key_mission_device := class(creative_device):
    @editable
    KeyTrigger:trigger_device = trigger_device{}

    @editable
    RequiredKeys:int = 3

    KeyText<localizes>(Found:int, Required:int):message = "Find the keys {Found} / {Required}"
    OpenText<localizes>:message = "The door is open"

    var FoundKeys:int = 0
    var Labels:[player]text_block = map{}

    OnBegin<override>()<suspends>:void =
        KeyTrigger.TriggeredEvent.Subscribe(OnKeyFound)
        GetPlayspace().PlayerAddedEvent().Subscribe(ShowLabel)
        GetPlayspace().PlayerRemovedEvent().Subscribe(ForgetLabel)
        for (Player : GetPlayspace().GetPlayers()):
            ShowLabel(Player)

    ShowLabel(Player:player):void =
        Label := text_block:
            DefaultTextColor := NamedColors.White
            DefaultTextSize := 36.0
            DefaultShadowColor := NamedColors.Black
            DefaultShadowOffset := option{vector2{X := 2.0, Y := 2.0}}
            DefaultShadowOpacity := 0.8
        if:
            not Labels[Player]
            PlayerUI := GetPlayerUI[Player]
            set Labels[Player] = Label
        then:
            Refresh(Label)
            PlayerUI.AddWidget(PlaceOnScreen(Label))

    ForgetLabel(Leaver:player):void =
        if (not GetPlayspace().GetPlayers().Find[Leaver]):
            var Rest:[player]text_block = map{}
            for (Player -> Label : Labels, Player <> Leaver):
                if (set Rest[Player] = Label) {}
            set Labels = Rest

    OnKeyFound(MaybeAgent:?agent):void =
        set FoundKeys += 1
        for (Player : GetPlayspace().GetPlayers(), Label := Labels[Player]):
            Refresh(Label)

    Refresh(Label:text_block):void =
        if (FoundKeys >= RequiredKeys):
            Label.SetText(OpenText)
            Label.SetTextColor(NamedColors.Gold)
        else:
            Label.SetText(KeyText(FoundKeys, RequiredKeys))

    # The canvas decides where it goes on the screen
    PlaceOnScreen(Content:widget):canvas =
        Point := vector2{X := 0.5, Y := 0.0}
        canvas:
            Slots := array:
                canvas_slot:
                    Anchors := anchors{Minimum := Point, Maximum := Point}
                    Alignment := Point
                    Offsets := margin{Top := 60.0}
                    SizeToContent := true
                    Widget := Content
```

Text is a `message`, not a `string`. Declare it with `<localizes>` and pass the changing parts as arguments.

Each player gets their own widget, kept in `Labels`. A single shared widget could not show different text to different people. `ShowLabel` also serves late arrivals, so it calls `Refresh` to put in the current count before adding the widget. `ForgetLabel` drops the entry of anyone who leaves. If it stayed, the text would not appear when the same person came back.

## Behavior and notes
### Always set the color
Unspecified text is black at size 32. That is unreadable in dark scenes, so write `DefaultTextColor` every time.

### A shadow needs both an offset and an opacity
Shadow opacity defaults to 0, so a color and an offset alone show nothing until you raise `DefaultShadowOpacity`. `DefaultShadowOffset` is a `?vector2`, so wrap it in `option{...}`. Larger X moves the shadow right and larger Y moves it down; `SetShadowOffset(false)` removes it.

### Do not rely on the widget for right alignment or ellipsis
On v44.00, text in a 600-wide slot stayed on the left after `SetJustification(text_justification.Right)`. To align right, use `HorizontalAlignment` on the slot that holds the widget.

`Ellipsis` was similar: text longer than a 200-wide slot was not shortened and simply overflowed. Limit the length of names and the like before passing them, or leave room.

### Replaced text can wrap into a narrow column
With `AutoWrap`, replacing a short text by a longer one through `SetText` can wrap at the width of the old text. Setting `HorizontalAlignment` of the slot to `Fill` fixes it ([why](../../../uefn/03_UI_Presentation/VerseOnlyUI.md), section 11).

## Declaration
```verse
# Text block widget. Displays text to the user.
text_block<native><public> := class<final>(text_base):
    # The direction the shadow is cast. Used only during initialization of the widget and not modified by SetShadowOffset.
    DefaultShadowOffset<native><public>:?(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # The color of the shadow. Used only during initialization of the widget and not modified by SetShadowColor.
    DefaultShadowColor<native><public>:color = external {}

    # The opacity of the shadow. Used only during initialization of the widget and not modified by SetShadowOpacity.
    DefaultShadowOpacity<native><public>:type {_X:float where 0.000000 <= _X, _X <= 1.000000} = external {}

    # Sets the direction the shadow is cast.
    SetShadowOffset<native><public>(InShadowOffset:?(/UnrealEngine.com/Temporary/UI:)vector2):void

    # Gets the direction the shadow is cast.
    GetShadowOffset<native><public>():?(/UnrealEngine.com/Temporary/UI:)vector2

    # Sets the color of the shadow.
    SetShadowColor<native><public>(InColor:color):void

    # Gets the color of the shadow.
    GetShadowColor<native><public>():color

    # Sets the opacity of the shadow.
    SetShadowOpacity<native><public>(InOpacity:type {_X:float where 0.000000 <= _X, _X <= 1.000000}):void

    # Gets the opacity of the shadow.
    GetShadowOpacity<native><public>():type {_X:float where 0.000000 <= _X, _X <= 1.000000}
```

## Fields
| Field | Description |
| --- | --- |
| `DefaultShadowOffset` | How far the shadow is offset, in px. None (`false`) by default. |
| `DefaultShadowColor` | Shadow color. Black by default. |
| `DefaultShadowOpacity` | Shadow opacity (0.0 to 1.0). 0.0 by default, so invisible. |

## Functions
| Function | Description |
| --- | --- |
| `SetShadowOffset` | Changes the shadow offset. `false` removes the shadow. |
| `GetShadowOffset` | Returns the current offset, or `false` if there is none. |
| `SetShadowColor` | Changes the shadow color. |
| `GetShadowColor` | Returns the shadow color. |
| `SetShadowOpacity` | Changes the shadow opacity. |
| `GetShadowOpacity` | Returns the shadow opacity. |

## Related
- [Score HUD sample](../../../uefn/06_Samples/ScoreHud.md)
- [canvas (choosing where to show it)](../../UnrealEngine/canvas/README.md)
- [UI without a Widget Blueprint](../../../uefn/03_UI_Presentation/VerseOnlyUI.md)
