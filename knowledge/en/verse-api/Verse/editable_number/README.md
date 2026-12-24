# editable_number

> Summary: An attribute that gives a number field a range and a step. It catches bad settings, such as a divisor of 0 or a negative wait time, while they are being typed.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## When to use it
Use it for values you type exactly, such as counts, seconds and distances. For values you tune by feel with the mouse, [editable_slider](../editable_slider/README.md) fits better.

## How to use it
Write the type, as in `@editable_number(int)` or `@editable_number(float)`. Leaving it out gives error 3547. Wrap the values in `option{}`. You may give only a minimum or only a maximum.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

wave_settings_component<public> := class<final_super>(component):

    # How many to spawn per wave
    @editable_number(int):
        MinValue := option{1}
        MaxValue := option{20}
    SpawnCount:int = 5

    # Seconds between waves
    @editable_number(float):
        MinValue := option{0.25}
        MaxValue := option{60.0}
        SpinBoxDelta := option{0.25}
    IntervalSeconds:float = 5.0

    OnSimulate<override>()<suspends>:void =
        loop:
            Print("Spawning {SpawnCount}")
            Sleep(IntervalSeconds)
```

`SpinBoxDelta` is the step that values snap to. In the example, the interval moves in steps of 0.25 seconds.

## Behavior and notes
- The range applies to input in the editor. It does not limit values computed in code or assigned to a `var`. Use `Clamp` for those.
- `MinValue` must have the type written in the parentheses. `option{0}` does not work on a `float` field.
- When 0 has a meaning of its own, say so in the `ToolTip`, for example "0 means it never stops".

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_number<public>(t:type) := class<final><computes>(editable):
    (/Verse.org/Simulation/editable_number:)Simulation_editable_number_Variance<private>():tuple(t, t, t) = external {}

    # The minimum value the editor allows.
    MinValue<public>:?t = external {}

    # The maximum value the editor allows.
    MaxValue<public>:?t = external {}

    # Snap the spinbox to the nearest delta.
    SpinBoxDelta<public>:?t = external {}
```

## Related
- [editable (choosing an attribute)](../editable/README.md)
- [learn: number ranges](https://learn.gorosuke.net/en/verse-docs/attribute/editable-number/)
