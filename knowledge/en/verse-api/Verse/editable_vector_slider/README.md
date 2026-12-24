# editable_vector_slider

> Summary: An attribute that shows each component of a `vector3` or similar field as a slider. Use it for scale multipliers and small position adjustments.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## How to use it
It is written like [editable_vector_number](../editable_vector_number/README.md), with the component type `float` in the parentheses. Give `MinComponentValue` and `MaxComponentValue`, which become the ends of the sliders.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# For an entity that enters the scene once. If you remove it and add it back, the multiplier applies again
stretch_component<public> := class<final_super>(component):

    # Multiplier for the placed size
    @editable_vector_slider(float):
        ShowPreserveRatio := true
        MinComponentValue := option{0.5}
        MaxComponentValue := option{3.0}
        SliderDelta := option{0.1}
    Stretch:vector3 = vector3{Forward := 1.0, Left := 1.0, Up := 1.0}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Placed := Entity.GetLocalTransform()
        NewTransform := transform:
            Translation := Placed.Translation
            Rotation := Placed.Rotation
            Scale := Placed.Scale * Stretch
        Entity.SetLocalTransform(NewTransform)
```

`SliderDelta` sets how far one step moves. `SliderExponent` and the mouse sensitivity fields mean the same as in [editable_slider](../editable_slider/README.md).

For positions you want to enter exactly in centimeters, `editable_vector_number` is easier to handle.

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_vector_slider<public>(t:type) := class<final><computes>(editable):
    (/Verse.org/Simulation/editable_vector_slider:)Simulation_editable_vector_slider_Variance<private>():tuple(t, t, t, t) = external {}

    # Show the button that allows locking the vector aspect ratio.
    ShowPreserveRatio<public>:logic = external {}

    # Show the button that allows normalizing the vector.
    ShowNormalize<public>:logic = external {}

    # The minimum value allowed for each vector element.
    MinComponentValue<public>:?t = external {}

    # The maximum value allowed for each vector element.
    MaxComponentValue<public>:?t = external {}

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
