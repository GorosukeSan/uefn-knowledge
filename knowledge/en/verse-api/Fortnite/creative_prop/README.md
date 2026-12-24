# creative_prop

> Summary: Controls a prop placed on the island from Verse. Moving floors, vanishing platforms, opening walls and balls you can kick are mostly built with it.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Devices`

## When to use it
Receive a prop placed in the editor through `@editable`, or create one during the game with `SpawnProp`. It does not work on Scene Graph entities; move those through the entity itself.

Moving and hiding a prop do not need physics. Motion such as rolling when pushed needs both physics enabled on the island and a prop that supports it.

## How to use it
This platform sinks when stepped on, disappears, and returns to its place after 3 seconds.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# A platform that sinks a little when stepped on, disappears, and comes back later
crumbling_floor_device := class(creative_device):
    @editable
    Platform:creative_prop = creative_prop{}

    # A trigger placed on top of the platform
    @editable
    StepTrigger:trigger_device = trigger_device{}

    @editable
    ReturnSeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        Home := Platform.GetGlobalTransform()
        Sunk := transform:
            Translation := Home.Translation + vector3{Up := -30.0}
            Rotation := Home.Rotation
            Scale := Home.Scale
        loop:
            StepTrigger.TriggeredEvent.Await()
            Platform.MoveTo(Sunk, 0.6)
            Platform.Hide()
            Sleep(ReturnSeconds)
            Platform.SetGlobalTransform(Home)
            Platform.Show()
```

`MoveTo` does not continue until the move is finished, so sinking, hiding, waiting and returning can be written in order. Positions are in cm. The transform also carries the size, so the original `Scale` is passed along.

Steps taken while the platform is moving are ignored, because the code is not at `Await` then. Place one device per platform and each works on its own.

## Choosing how to move it
| Goal | Use |
| --- | --- |
| Move once and wait for arrival | `MoveTo` |
| Keep repeating the same motion | [GetAnimationController](GetAnimationController.md) |
| Move instantly | `TeleportTo`, `SetGlobalTransform` |
| Launch or roll with physics | [ApplyLinearImpulse](ApplyLinearImpulse.md) |

`MoveTo`, `TeleportTo` and `SetGlobalTransform` come from the base class, [creative_object](../creative_object/README.md).

## Behavior and notes
### Hide or remove
`Hide` turns off collision together with the visuals, and `Show` restores both. It cannot make an invisible wall.

`Dispose` removes the prop from the island for good. Use `Hide` for anything you will need again, and `Dispose` for props created with `SpawnProp` that are finished. `SpawnProp` has a limit, so props left behind eventually stop new ones from appearing ([spawning and limits](../../../uefn/04_Gameplay_Platform/CreativePropAssetsAndSpawn.md)).

### When the field is empty
If no prop is assigned to the `@editable`, the value stays `creative_prop{}`. Then `IsValid[]` and `TeleportTo[...]` fail and the mass reads 0. There is no runtime error; a failed `TeleportTo` only logs `The specified object has been disposed or is otherwise invalid` (v44.00). Check the field first when nothing moves.

`IsValid[]` also fails after `Dispose`. Calling `GetTransform` on a removed prop is a runtime error, so check `IsValid[]` first when the prop may be gone.

### Changing the look
Without an index, `SetMaterial` changes only element 0. For a prop with several materials, change them one by one with `?Index`.

## Declaration
```verse
# A Fortnite prop that has been placed or spawned in the island.
creative_prop<native><public> := class<concrete><final>(creative_object, invalidatable):
    # Destroys the `creative_prop` and remove it from the island.
    Dispose<native><override>():void

    # Succeeds if this object has been disposed of either via `Dispose()` or through an external system.
    IsDisposed<native><final><public>()<transacts><decides>:void

    # Succeeds if this object has not been disposed of either via `Dispose()` or through an external system.
    IsValid<native><override>()<transacts><decides>:void

    # Changes the Mesh used by this instance.
    SetMesh<native><public>(Mesh:mesh)<transacts>:void

    # Changes the Material of the Mesh used by this instance. Optionally can specify which Mesh element index to apply the material to, otherwise defaults to the 0 (default) Mesh element
    SetMaterial<native><public>(Material:material, ?Index:int = external {})<transacts>:void

    # Shows the `creative_prop` in the world and enable collisions.
    Show<native><public>()<transacts>:void

    # Hides the `creative_prop` in the world and disable collisions.
    Hide<native><public>()<transacts>:void

    # Enable/disable whether this prop can be damaged. If disabled, the creative prop will not take damage from attacks.
    var CanBeDamaged<public>:logic = external {}

    # Returns a ‘creative_prop’s linear velocity in meters/second.
    GetLinearVelocity<native><public>()<reads>:(/Verse.org/SpatialMath:)vector3

    # Set a ‘creative_prop’s linear velocity in meters/second. Will not do anything if physics is disabled.
    SetLinearVelocity<native><public>(LinearVelocity:(/Verse.org/SpatialMath:)vector3):void

    # Apply a linear impulse to a ‘creative_prop’ with units in Newton*seconds. Will not do anything if physics is disabled.
    ApplyLinearImpulse<native><public>(LinearImpulse:(/Verse.org/SpatialMath:)vector3):void

    # Returns a ‘creative_prop’s angular velocity in radians/second.
    GetAngularVelocity<native><public>()<reads>:(/Verse.org/SpatialMath:)vector3

    # Set a ‘creative_prop’s angular velocity in radians/seconds. Will not do anything if physics is disabled.
    SetAngularVelocity<native><public>(AngularVelocity:(/Verse.org/SpatialMath:)vector3):void

    # Apply an angular impulse to a ‘creative_prop’ with units in Newton*meter*seconds. Will not do anything if physics is disabled.
    ApplyAngularImpulse<native><public>(AngularImpulse:(/Verse.org/SpatialMath:)vector3):void

    # Returns a ‘creative_prop’s mass in kilograms.
    GetMass<native><public>()<reads>:float

    # Apply a force to a ‘creative_prop’ with units in Newtons. Will not do anything if physics is disabled.
    ApplyForce<native><public>(Force:(/Verse.org/SpatialMath:)vector3):void

    # Apply a torque to a ‘creative_prop’ with units in Newton*meters. Will not do anything if physics is disabled.
    ApplyTorque<native><public>(Torque:(/Verse.org/SpatialMath:)vector3):void

    # Get whether a ‘creative_prop’ is dynamic (affected by physics functions).
    GetDynamic<native><public>()<reads>:logic

    # Set whether a ‘creative_prop’ is dynamic (affected by physics functions). Will not do anything if physics is disabled OR the prop does not have a FortPhysicsComponent.
    SetDynamic<native><public>(Dynamic:logic):void
```

## Fields
| Field | Description |
| --- | --- |
| `CanBeDamaged` | Whether attacks can damage it. Set `false` to keep it from being destroyed. |

## Functions
| Function | Description |
| --- | --- |
| `Dispose` | Removes the prop from the island for good. |
| `IsDisposed` | Succeeds if the prop has been removed. |
| `IsValid` | Succeeds if the prop has not been removed. |
| `SetMesh` | Changes the mesh. |
| `SetMaterial` | Changes the material. Element 0 if `?Index` is omitted. |
| `Show` | Shows the prop and enables collision. |
| `Hide` | Hides the prop and disables collision. |
| `GetLinearVelocity` | Returns the velocity in m/s. |
| `SetLinearVelocity` | Sets the velocity in m/s. Does nothing without physics. |
| [ApplyLinearImpulse](ApplyLinearImpulse.md) | Applies an impulse in N·s. Does nothing without physics. |
| `GetAngularVelocity` | Returns the angular velocity in rad/s. |
| `SetAngularVelocity` | Sets the angular velocity in rad/s. Does nothing without physics. |
| `ApplyAngularImpulse` | Applies an angular impulse in N·m·s. Does nothing without physics. |
| `GetMass` | Returns the mass in kg. |
| `ApplyForce` | Applies a force in N. Call it repeatedly to keep pushing. Does nothing without physics. |
| `ApplyTorque` | Applies a torque in N·m. Does nothing without physics. |
| `GetDynamic` | Returns `true` if physics moves the prop. |
| `SetDynamic` | Switches whether physics moves the prop. Does nothing on props without physics. |
| [GetAnimationController](GetAnimationController.md) (extension) | Returns the [animation_controller](../animation_controller/README.md) used for repeating motion. |

## Related
- [creative_object](../creative_object/README.md)
- [Reusing props sample](../../../uefn/06_Samples/ObjectPool.md)
- [Moving physics props](../../../uefn/04_Gameplay_Platform/PhysicsPropControl.md)
