# editable_slider

> Summary: An attribute that shows a number field as a slider. Use it for values you settle by dragging, such as volume, ratios and brightness.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## When to use it
It suits values with fixed ends where the exact digits matter little. When an exact number such as 12 matters, choose [editable_number](../editable_number/README.md).

## How to use it
Write both `MinValue` and `MaxValue`, since they become the two ends of the slider.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

drop_rate_component<public> := class<final_super>(component):

    # Drop chance (0 never, 1 always)
    @editable_slider(float):
        MinValue := option{0.0}
        MaxValue := option{1.0}
        SliderDelta := option{0.05}
    DropRate:float = 0.25

    # Spread angle (degrees)
    @editable_slider(float):
        MinValue := option{0.0}
        MaxValue := option{180.0}
        SliderDelta := option{5.0}
    SpreadDegrees:float = 45.0
```

`SliderDelta` is how much the value moves per step. Around 0.05 for a 0 to 1 ratio, or 5.0 for an angle, makes it easy to stop on round values.

`SliderExponent` bends the scale of the slider. The digest gives 1 to 20 as the common range. Try it when a value covers a wide span, such as 10 to 10000, and you want finer control at one end.

## Behavior and notes
- As with `editable_number`, write the type, wrap values in `option{}`, and remember that the range only applies to input in the editor.
- `MouseLinearDeltaSensitivity` sets how quickly the value changes when dragging with the mouse. Change it only if the default gets in the way.

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_slider<public>(t:type) := class<final><computes>(editable):
    (/Verse.org/Simulation/editable_slider:)Simulation_editable_slider_Variance<private>():tuple(t, t, t, t) = external {}

    # The minimum value of the editor slider.
    MinValue<public>:?t = external {}

    # The maximum value of the editor slider.
    MaxValue<public>:?t = external {}

    # The amount the slider moves for each step.
    SliderDelta<public>:?t = external {}

    # Used to scale a slider exponentially. Common values are found within the range of 1-20.
    SliderExponent<public>:?t = external {}

    # Used to change how sensitive the field value is when moving the slider via mouse cursor.
    MouseLinearDeltaSensitivity<public>:float = external {}

    MouseShiftMovePixelPerDelta<public>:float = external {}
```

## Related
- [editable (choosing an attribute)](../editable/README.md)
- [editable_vector_slider](../editable_vector_slider/README.md)
