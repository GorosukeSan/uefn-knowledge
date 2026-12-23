# @editable

> Summary: `@editable` lets a field be set in the editor's Details panel. Variants such as `@editable_slider` set ranges and input widgets.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
@editable
Speed:float = 100.0

@editable_number(int):
    MinValue := option{0}
    MaxValue := option{10}
Limit:int = 5
```

## Where it can be used
- Class and struct fields and module-level constants. On a function it is V3596; it cannot be used on locals.

## Rules
| Attribute | Value type | Main settings |
|---|---|---|
| `@editable` | Any | `ToolTip`, `Categories` (both `message`) |
| `@editable_text_box` | string | `MultiLine`, `MaxLength` |
| `@editable_slider(t)` | numbers | `MinValue`, `MaxValue`, `SliderDelta`, `SliderExponent` |
| `@editable_number(t)` | numbers | `MinValue`, `MaxValue`, `SpinBoxDelta` |
| `@editable_vector_slider(t)` | vectors | `ShowPreserveRatio`, `ShowNormalize`, `SliderDelta` |
| `@editable_vector_number(t)` | vectors | `ShowPreserveRatio`, `ShowNormalize`, `SpinBoxDelta` |
| `@editable_container` | arrays etc. | `AllowReordering` |

- A string literal in `ToolTip` is V3509; use a [localizes](localizes.md) message.
- Omitting the type argument where required is V3547. A `?any` field is V3604.
- It also applies to `var`, `<private>`, option, map, tuple, `?entity` and `concrete_subtype` fields (checked by type checking; editor display is `Unverified`).
- An `@editable` without a default is V3519 in the v43 type checker; give a default.
- Make a struct `<concrete>` to edit it.
- Add new enum values only at the end (values appear to be saved by order; `Unverified`).

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

SpeedTip<localizes>:message = "Units per second"

editable_demo_device := class(creative_device):
    @editable { ToolTip := SpeedTip }
    Speed:float = 100.0

    @editable_number(int):
        MinValue := option{0}
        MaxValue := option{10}
    Lives:int = 3

    @editable_text_box:
        MultiLine := true
        MaxLength := 200
    Note:string = ""

    @editable_slider(float):
        MinValue := option{0.0}
        MaxValue := option{1.0}
    Volume:float = 0.5
```

## Common mistakes
- Passing a string to `ToolTip`.
- Putting the attribute on the same line as the field (write it above).

## Related
[concrete](concrete.md) / [open_closed](open_closed.md) / [localizes](localizes.md) / [Designing @editable](../uefn/02_SceneGraphDesign/EditableDesign.md)
