# spatial_sense_emitter

> Summary: The interface for the noticed side of a sense you build yourself, such as smell or magic, that works by range. It can be found only while it is registered.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Perception`

## When to use it
To make a sound, use the ready-made [hearing_emitter_component](../hearing_emitter_component/README.md). For a sense of your own, build it as a pair with the noticing side, [spatial_sense_detector](../spatial_sense_detector/README.md), whose `EmitterType` names your component.

It is `@experimental`, so an island that uses it cannot be published.

## How to use it
It needs little code. Inherit from it together with [component](../component/README.md) and register with `RegisterEmitter[]`.

(type-checked, v44.10)
```verse
using { /Verse.org/Perception }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# A magic stone that is noticed only while it glows
magic_stone_component<public> := class<final_super>(component, spatial_sense_emitter):
    var Registration<private>:?cancelable = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        StartGlow()

    OnEndSimulation<override>():void =
        StopGlow()
        (super:)OnEndSimulation()

    # If it already glows, registration fails and nothing changes
    StartGlow<public>():void =
        if (NewRegistration := RegisterEmitter[]):
            set Registration = option{NewRegistration}

    StopGlow<public>():void =
        if (Active := Registration?):
            Active.Cancel()
        set Registration = false
```

The [spatial_sense_detector sample](../spatial_sense_detector/README.md) has the complete code with both sides.

## Behavior and notes
Registration is not automatic. Register in `OnBeginSimulation` and always call `Cancel()` in `OnEndSimulation`. If the emitter disappears without that, the side that noticed it never hears that the detection ended.

`RegisterEmitter[]` fails in these cases (v44.00).

- It is already registered. After `Cancel()` you can register again
- The class is not a component
- The component has not been added to an `entity` yet

Without a mesh on the `entity`, the noticed area is a single point; with one, it is the whole shape. If the noticing side has no mesh either, it is never found, however close it is.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Paired with a `spatial_sense_detector`, implement this interface on a `component` to mark it as a sense emitter.
# Emits as a point at the entity's transform. A `mesh_component` can be added to the entity to define an emission volume.
# An emitter is detected when either an emitter is inside a detector's volume or a detector is inside an emitter's volume.
spatial_sense_emitter<native><public> := interface:
    # Enrolls this emitter in the spatial perception system so detectors can find it. Fails if the implementer is not a `component`, or is already enrolled. Cancel the returned cancelable to unenroll.
    RegisterEmitter<final><public>()<transacts><decides>:cancelable = external {}
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description |
| --- | --- |
| `RegisterEmitter` | Registers as the noticed side. Take it back with `Cancel()` on the return value. |

## Related
- [Perception API](../../../uefn/02_SceneGraphDesign/PerceptionApi.md)
