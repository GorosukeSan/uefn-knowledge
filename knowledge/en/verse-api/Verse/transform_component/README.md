# transform_component

> Summary: The part that holds an entity's position, rotation and scale. Normally you do not touch it directly; you read and write it through [Entity.SetGlobalTransform](../entity/SetGlobalTransform.md) and `SetLocalTransform`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
You name it yourself when you create an entity in code. A fresh `entity{}` does not have this component yet (v44.00). To give it a position from the start, pass it along with the other components.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Creates one light a little above the entity
overhead_light_component<public> := class<final_super>(component):
    @editable
    HeightCentimeters:float = 250.0

    var HasLamp:logic = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # Do not create a second light when the entity re-enters the scene
        if (not HasLamp?):
            set HasLamp = true
            AddLamp()

    AddLamp():void =
        Lamp := entity{}
        Offset := transform{Translation := vector3{Up := HeightCentimeters}}
        Lamp.AddComponents(array{
            transform_component{Entity := Lamp, LocalTransform := Offset},
            sphere_light_component{Entity := Lamp}})
        Entity.AddEntities(array{Lamp})
```

Set `LocalTransform`. A `GlobalTransform` given here is overwritten by the value computed from `LocalTransform`.

## Behavior and notes
`LocalTransform` is the position seen from the parent. While `Origin` is set, it is seen from that origin instead ([SetOrigin](../entity/SetOrigin.md)). Moving the parent changes the child's `GlobalTransform` but not its `LocalTransform`.

Do not write to an entity that is being moved by a [keyframed_movement_component](../keyframed_movement_component/README.md). Two pieces of code would be writing the same position.

## Declaration
```verse
# Stores the transforms for an entity, which are used to position the entity.
transform_component<native><public> := class<final><final_super>(component):
    # Current transform of the entity, globally referenced. Any value set at construction will be overrridden with the calculation from the Local Transform
    var GlobalTransform<public>:(/Verse.org/SpatialMath:)transform = external {}

    # LocalTransform to its parent/origin
    var LocalTransform<public>:(/Verse.org/SpatialMath:)transform = external {}

    # alternate origin than the default parent entity
    var Origin<public>:?origin = external {}
```

## Fields
| Field | Description |
| --- | --- |
| `GlobalTransform` | Position, rotation and scale in the world |
| `LocalTransform` | Position, rotation and scale seen from the parent or `Origin` |
| `Origin` | What to use as the reference instead of the parent |
