# message

> Summary: The type for text shown on the screen. The translation for the player's language is picked automatically. Create it with a definition marked `<localizes>` and pass it to text widgets and HUD functions.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
Use `message` for text that players see and `string` for text used only in code. Functions that put text on the screen, such as `text_block` and `Show` of `hud_message_device`, take a `message`.

A `string` cannot be passed where a `message` is expected. You normally do not need the opposite direction, reading a `message` back as a `string`.

## How to use it
This device shows a different sentence depending on the score.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

GoalReachedText<localizes>:message = "Goal reached"
PointsLeftText<localizes>(Points:int):message = "{Points} points to go"

goal_text_device := class(creative_device):

    @editable
    ScoreButton:button_device = button_device{}

    @editable
    Hud:hud_message_device = hud_message_device{}

    @editable
    GoalPoints:int = 10

    var Points:int = 0

    OnBegin<override>()<suspends>:void =
        ScoreButton.InteractedWithEvent.Subscribe(OnPressed)

    OnPressed(Agent:agent):void =
        set Points += 1
        Text := if (Points >= GoalPoints) then GoalReachedText else PointsLeftText(GoalPoints - Points)
        Hud.Show(Agent, Text)
```

Define one message per sentence and make only the changing part a parameter. Parameters may be `string`, `int` or `float`. If you build a sentence from separate pieces, it cannot be translated into languages with a different word order, so write it as one sentence.

A catch-all definition of just `"{Text}"` can show any string, but that text is never translated.

## Behavior and notes
- Definitions with parameters cannot be called in a failure context (error 3512). Create the message in the `then` part or on a line before the `if`, not in the condition.
- `int` parameters are shown with separators, as in `1,000`. For years or IDs, make a `string` with `"{Year}"` first and pass that.
- Always write the type `:message` in the definition, and a plain string literal on the right. An expression such as `"A" + "B"` is not allowed.
- A name in braces that is not a parameter causes no error. It appears as it is in the text.
- For an `@editable` field, use a definition without parameters as the default.
- To join several messages with a separator, use `Join(Messages, Separator)`.

## Declaration
```verse
@ignore_constructor_access_specifier
# A localizable text message.
message<native><public> := class<epic_internal>:
```

## Related
- [localizes (writing definitions)](../../../verse-language/localizes.md)
- [Creating messages and their limits](../../../uefn/01_VerseLanguage/LocalizedMessages.md)
- [learn: the message type](https://learn.gorosuke.net/en/verse-docs/type/message/)
