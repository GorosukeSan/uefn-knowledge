# @editable

> Summary: `@editable` lets a field be set in the editor's Details panel. Variants such as `@editable_slider` set ranges and input widgets.
> Applies to: UEFN v44.10

## Syntax
```verse
@editable
Speed:float = 100.0

@editable_number(int):
    MinValue := option{0}
    MaxValue := option{10}
Limit:int = 5
```

## Where it can be used
- Fields of classes, structs and interfaces, including `var` and `<private>` ones. On a function it is V3596.
- Module-level constants and locals pass the type check, but they are not values of a placed device or entity. Use a field for anything you want to change in the Details panel.

| Field type | Allowed |
|---|---|
| `logic`, `int`, `float`, `string`, `message`, enums | Yes |
| Narrowed `type{X:int where 0 <= X}` | Yes |
| Classes, interfaces, `?agent`, `?entity`, `?mesh_component`, `button_device` | Yes |
| `struct<concrete>` | Yes |
| A struct without `<concrete>` (also for an `@editable` field inside another struct) | V3604 |
| `[]t`, `?t`, `[k]t`, `tuple(...)` | Yes, if the inner types are allowed |
| `subtype(c)`, `concrete_subtype(c)`, `castable_concrete_subtype(c)` | Yes, if c is a class or interface (`subtype(int)` is V3604) |
| `castable_subtype(c)`, `?castable_subtype(c)` | V3604 |
| `char`, `any`, `type`, function types `type{_():void}` | V3604 |
| `Value:t` in a parametric class | V3604 |

## Default values
Whether a default is required depends on the class that holds the field.

| Where the field is written | Default |
|---|---|
| A `<concrete>` class or struct | Required (V3519) |
| A class deriving from a `<concrete>` class | Required (V3519) |
| A device deriving from `creative_device` (it is `<concrete>`) | Required (V3519) |
| A class deriving from `component` | Optional |
| An ordinary class without `<concrete>` | Optional |

- `<concrete>` promises that the class can be created with nothing supplied. The rule covers every field of such a class, `@editable` or not.
- In a component, `Icon:texture` with no default expresses "this must be set", without naming a placeholder asset in code.
- If a field without a default has one of your classes as its type (or an array or option of it), that class is checked too. A field in it with neither a default nor `@editable` is V3600.
- Component types such as `mesh_component`, or your own components, can also give V3600 without a default, because every component has an `Entity` with no default. Write a default: `Mesh:?mesh_component = false` or `Meshes:[]mesh_component = array{}`.

```verse
# NG: V3600. Count in wave_data has neither a default nor @editable
wave_data := class:
    Count:int

wave_component := class<final_super>(component):
    @editable
    Wave:wave_data
```

- In the UE6 development compiler, classes deriving from a `<concrete>` class may omit defaults, the V3600 cases above pass, and `castable_subtype(c)` and structs without `<concrete>` can be `@editable`.

## Rules
| Attribute | Value type | Main settings |
|---|---|---|
| `@editable` | The allowed types above | `ToolTip`, `Categories` (both `message`) |
| `@editable_text_box` | string | `MultiLine`, `MaxLength` |
| `@editable_slider(t)` | numbers | `MinValue`, `MaxValue`, `SliderDelta`, `SliderExponent` |
| `@editable_number(t)` | numbers | `MinValue`, `MaxValue`, `SpinBoxDelta` |
| `@editable_vector_slider(t)` | vectors | `MinComponentValue`, `MaxComponentValue`, `ShowPreserveRatio`, `ShowNormalize`, `SliderDelta` |
| `@editable_vector_number(t)` | vectors | `MinComponentValue`, `MaxComponentValue`, `ShowPreserveRatio`, `ShowNormalize`, `SpinBoxDelta` |
| `@editable_container` | arrays etc. | `AllowReordering` |

- A string literal in `ToolTip` is V3509; use a [localizes](localizes.md) message defined at module level (one inside the same class is V3506).
- Attributes with `(t)` need both the type and settings, as in `@editable_number(int):` above. `@editable_number(int)` with no settings is V3553; use plain `@editable` when there is nothing to set.
- Omitting the type is V3547 for a bare `@editable_number`, V3605 for `@editable_number:` with settings. A `t` that differs from the field's type is not reported, so keep them the same.
- To edit the items inside a struct or class, put `@editable` on its fields too.
- Another field's default cannot read an `@editable` field, `Total:int = Count + 1` (V3502, also with `<final>`). Compute it in `OnBegin` or `OnSimulate`.
- A subclass may override the default (`Count<override>:int = 5`), but not the type (V3604).
- A default outside `MinValue` and `MaxValue` passes; the range is not checked.
- Add new enum values only at the end. In the v43.10 editor, inserting a value in the middle shifted the values of components already placed in the level to different ones.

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
