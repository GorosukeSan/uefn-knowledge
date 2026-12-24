# editable_vector_number

> Summary: An attribute that gives `vector3` and similar fields a range and a step for each component. Use it to type in room sizes and position offsets.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## How to use it
The type in the parentheses is the type of a component, `float`, not `vector3`. The same range and step apply to all components.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

room_shape_component<public> := class<final_super>(component):

    # Room size (cm)
    @editable_vector_number(float):
        ShowPreserveRatio := true
        MinComponentValue := option{100.0}
        MaxComponentValue := option{5000.0}
        SpinBoxDelta := option{50.0}
    RoomSize:vector3 = vector3{Forward := 800.0, Left := 600.0, Up := 300.0}

    # Wind direction
    @editable_vector_number(float):
        ShowNormalize := true
    WindDirection:vector3 = vector3{Forward := 1.0}
```

`ShowPreserveRatio` adds a button that locks the proportions. While locked, changing one component changes the others by the same ratio, which suits sizes.

`ShowNormalize` adds a button that makes the length 1 while keeping the direction. Use it for fields that hold a direction.

If each component needs a different range, split it into separate `float` fields and use [editable_number](../editable_number/README.md).

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_vector_number<public>(t:type) := class<final><computes>(editable):
    (/Verse.org/Simulation/editable_vector_number:)Simulation_editable_vector_number_Variance<private>():tuple(t, t, t) = external {}

    # Show the button that allows locking the vector aspect ratio.
    ShowPreserveRatio<public>:logic = external {}

    # Show the button that allows normalizing the vector.
    ShowNormalize<public>:logic = external {}

    # The minimum value allowed for each vector element.
    MinComponentValue<public>:?t = external {}

    # The maximum value allowed for each vector element.
    MaxComponentValue<public>:?t = external {}

    # Snap the spinbox to the nearest delta.
    SpinBoxDelta<public>:?t = external {}
```

## Related
- [editable (choosing an attribute)](../editable/README.md)
- [editable_vector_slider](../editable_vector_slider/README.md)
- [vector3](../vector3/README.md)
