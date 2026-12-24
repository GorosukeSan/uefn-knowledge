# tick_events

> Summary: Lets you run code every frame either before or after physics. You reach it through `TickEvents` on a `component`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
| Use | For |
| --- | --- |
| `PrePhysics` | Code that affects physics, such as choosing a push direction or a target position |
| `PostPhysics` | Code that reads the result, such as following something physics moved or measuring where it ended up |

When the order relative to physics does not matter, a `loop` with `Sleep(0.0)` in `OnSimulate` is enough. Avoid running something every frame when a few times per second would do.

## How to use it
This keeps a name tag right above a ball that physics rolls around. It uses `PostPhysics` because the tag should move after the ball's position is settled.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

name_tag_component<public> := class<final_super>(component):
    @editable
    Ball:?entity = false

    @editable
    HeightCentimeters:float = 120.0

    var Subscription:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        set Subscription = option{TickEvents.PostPhysics.Subscribe(OnPostPhysics)}

    OnEndSimulation<override>():void =
        if (Active := Subscription?):
            Active.Cancel()
        (super:)OnEndSimulation()

    OnPostPhysics(DeltaSeconds:float):void =
        if (Target := Ball?):
            Above := Target.GetGlobalTransform().Translation + vector3{Up := HeightCentimeters}
            # Follow the position only; keep the tag's own rotation and scale
            Current := Entity.GetGlobalTransform()
            NewTransform := transform:
                Translation := Above
                Rotation := Current.Rotation
                Scale := Current.Scale
            Entity.SetGlobalTransform(NewTransform)
```

Subscribe when it begins, keep the `cancelable`, and call `Cancel()` on it in `OnEndSimulation`.

## Behavior and notes
Each arrives once per frame. In a session at about 30 fps, that was 30 times per second (v44.00). The argument is the seconds since the last frame; multiply a speed by it to get the distance to move.

## Declaration
```verse
# Describes discrete phases of a frame update. Subscribe to members of the tick_events object to run code before or after the physics system has updated your object, allowing you to affect or react to these updates.
tick_events<native><public> := class<epic_internal>:
    # Listen `PrePhysics` to run your code before the physics system has updated your object this frame.
    PrePhysics<native><public>:execution_listenable = external {}

    # Listen `PostPhysics` to run your code after the physics system has updated your object this frame.
    PostPhysics<native><public>:execution_listenable = external {}
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `PrePhysics` | `execution_listenable` | Fires before the physics update |
| `PostPhysics` | `execution_listenable` | Fires after the physics update |

## Related
- [execution_listenable](../execution_listenable/README.md)
- [component](../component/README.md)
