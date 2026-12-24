# editable

> Summary: An attribute that lets you change a field in the Details panel of the editor. Speeds and references can be set per placed object without touching the code.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## When to use it
Add it when you place several copies of a device or component and want each to behave differently. The value in the code is the default, and values changed in the Details panel are saved with each placed object.

The other `editable_*` attributes are relatives of this one. Choose by the kind of value and the input you want to offer. All of them accept `ToolTip` and `Categories`.

| Value | Attribute | In the Details panel |
| --- | --- | --- |
| Anything | `@editable` | The standard input for the type |
| A number to type exactly | [`@editable_number(t)`](../editable_number/README.md) | A number box with a range and a step |
| A number to tune by dragging | [`@editable_slider(t)`](../editable_slider/README.md) | A slider |
| Long text | [`@editable_text_box`](../editable_text_box/README.md) | A multi-line text box |
| An array | [`@editable_container`](../editable_container/README.md) | A list whose elements can be reordered |
| `vector3` and similar | [`@editable_vector_number(t)`](../editable_vector_number/README.md), [`@editable_vector_slider(t)`](../editable_vector_slider/README.md) | A number box or slider per component |

References to devices and props, `enum` values and `logic` can be picked with plain `@editable`.

## How to use it
This device lets whoever places it set a time limit, a target to connect and a note.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

GameCategory<localizes>:message = "Game flow"
TimeLimitTip<localizes>:message = "Time limit in seconds. 0 means no limit"
GoalTip<localizes>:message = "Device to activate when time is up"

time_limit_device := class(creative_device):

    @editable_number(float):
        ToolTip := TimeLimitTip
        Categories := array{GameCategory}
        MinValue := option{0.0}
        MaxValue := option{3600.0}
    TimeLimitSeconds:float = 180.0

    @editable:
        ToolTip := GoalTip
        Categories := array{GameCategory}
    FinishDevice:end_game_device = end_game_device{}

    # A note for whoever edits the level
    @editable_text_box:
        MultiLine := true
        MaxLength := 200
    Note:string = ""

    OnBegin<override>()<suspends>:void =
        if (TimeLimitSeconds > 0.0):
            Sleep(TimeLimitSeconds)
            Players := GetPlayspace().GetPlayers()
            if (Player := Players[0]):
                FinishDevice.Activate(Player)
```

`ToolTip` is the text shown when the mouse is over the name of the item. `Categories` are headings that group items.

Both are of type `message`. A string literal gives error 3509, so prepare a constant with `<localizes>` and pass that.

The most helpful things to put in a tooltip are the unit, what 0 means and how the item relates to other settings. Skip what the name already says.

## Behavior and notes
- It goes on fields of classes and structs and on constants at module level. On a function it gives error 3596.
- Changing the default in code later does not change objects already placed.
- When you change the name or type of a field, the values set in the editor are not carried over. Note them down first and enter them again.
- Add new `enum` values at the end. When values were inserted in the middle, the settings of placed objects shifted to other values (v43.10).
- To edit a list of your own structs, make the type `struct<concrete>` and put `@editable` on its fields as well.
- Use an `option` such as `?texture` only for items that may stay unset. If a required item is an `option`, a forgotten setting is hard to notice. In a component, a field without a default, such as `Icon:texture`, keeps the session from starting until it is set.

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable<public> := class<computes>(attribute):
    # The tooltip displayed in the editor.
    ToolTip<public>:message = external {}

    # The categories displayed in the editor.
    Categories<public>:[]message = external {}
```

## Related
- [Designing @editable fields](../../../uefn/02_SceneGraphDesign/EditableDesign.md)
- [@editable in the language](../../../verse-language/editable.md)
- [learn: setting values from the editor](https://learn.gorosuke.net/en/verse-docs/attribute/editable/)
