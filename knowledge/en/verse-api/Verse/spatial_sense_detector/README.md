# spatial_sense_detector

> Summary: The interface for the noticing side of a sense you build yourself, such as smell or magic, that works by range. `OnSpatialChange` is called when something enters the range.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
To react to sound, use the ready-made [hearing_detector_component](../hearing_detector_component/README.md). Inherit from this interface when you need a sense the engine does not have.

Always build it as a pair with a [spatial_sense_emitter](../spatial_sense_emitter/README.md), the side that is noticed, and put that type in `EmitterType`. The detector reacts only to that type and types that inherit from it, so several senses such as smell and magic do not mix.

It is `@experimental`, so an island that uses it cannot be published. For an island you publish, build the same thing with `EntityEnteredEvent` on a [mesh_component](../mesh_component/README.md).

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Goes on the source of a smell
smell_emitter_component<public> := class<final_super>(component, spatial_sense_emitter):
    var Registration<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (NewRegistration := RegisterEmitter[]):
            set Registration = option{NewRegistration}

    OnEndSimulation<override>():void =
        if (Active := Registration?):
            Active.Cancel()
        set Registration = false
        (super:)OnEndSimulation()

# Goes on the one that smells. The mesh on the same entity is the range
smell_detector_component<public> := class<final_super>(component, spatial_sense_detector):
    EmitterType<override>:castable_subtype(spatial_sense_emitter) = smell_emitter_component

    var Registration<private>:?cancelable = false
    # Sources in range right now
    var Nearby<private>:[]smell_emitter_component = array{}

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        if (NewRegistration := RegisterDetector[]):
            set Registration = option{NewRegistration}
        else:
            Print("Could not register the smell detector")

    OnEndSimulation<override>():void =
        if (Active := Registration?):
            Active.Cancel()
        set Registration = false
        set Nearby = array{}
        (super:)OnEndSimulation()

    # Only record here. Active can come many times in a row, so do not add twice
    OnSpatialChange<override>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void =
        if (Source := smell_emitter_component[Emitter]):
            Others := for (Other : Nearby, Other <> Source):
                Other
            if (State = sense_detection_state.Active):
                set Nearby = Others + array{Source}
            else:
                set Nearby = Others

    # React in this loop
    OnSimulate<override>()<suspends>:void =
        var WasSmelling:logic = false
        loop:
            IsSmelling := logic{Nearby.Length > 0}
            if (IsSmelling <> WasSmelling):
                set WasSmelling = IsSmelling
                if (IsSmelling?):
                    Print("Something smells")
                else:
                    Print("The smell is gone")
            Sleep(0.1)
```

Both components register at the start and call `Cancel()` at the end. Without registration they do not notice each other.

## Behavior and notes
### At least one side needs a mesh
An `entity` without a mesh counts as a point, and two points never detect each other. In the sample the smelling side has the mesh, which is its range. You can also put the mesh on the source, as the area the smell spreads over. Set the collision of a mesh used as a range to Overlap: a standard `cube` pushes out anyone who tries to enter.

### Only record inside OnSpatialChange
`OnSpatialChange` is called inside a transaction, so functions that cannot be rolled back, such as `SendDown`, cannot be called there. Only write to variables in it, and do the notifying in the `OnSimulate` loop.

In v44.00, `Active` arrived many times while the two overlapped, and one `Inactive` came last when the source was removed with `RemoveFromEntity`. Counting the calls therefore does not tell you how many sources there are. The sample removes the same source before adding it again.

### When registration fails
`RegisterDetector[]` fails if the detector is already registered or if the class is not a component. After `Cancel()` you can register again (v44.00).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Paired with a `spatial_sense_emitter`, implement this interface on a `component` to mark it as a sense detector. Detects from a point at the entity's transform.
# A `mesh_component` can be added to the entity to define a detection volume.
# A detector detects a sense when either an emitter is inside a detector's volume or a detector is inside an emitter's volume.
# On detection, `OnSpatialChange` is invoked.
spatial_sense_detector<native><public> := interface:
    # The emitter type this detector pairs with.
    EmitterType<public>:castable_subtype(spatial_sense_emitter)

    # Enrolls this detector in the perception system so it can perceive emitters. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
    RegisterDetector<final><public>()<transacts><decides>:cancelable = external {}

    # Fires on overlap changes between this detector and a paired emitter.
    OnSpatialChange<native_callable><protected>(Emitter:spatial_sense_emitter, State:sense_detection_state)<transacts>:void = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `EmitterType` | `castable_subtype(spatial_sense_emitter)` | The type to notice. Always override it. |

## Functions
| Function | Description |
| --- | --- |
| `RegisterDetector` | Registers as the noticing side. Take it back with `Cancel()` on the return value. |
| `OnSpatialChange` | Called by the engine when the overlap changes. Override it. |

## Related
- [sense_detection_state](../sense_detection_state/README.md)
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
