# creative_prop

> Summary: A Fortnite prop that has been placed or spawned in the island.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CanBeDamaged` | `var CanBeDamaged<public>:logic = external {}` | Enable/disable whether this prop can be damaged. If disabled, the creative prop will not take damage from attacks. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [Dispose](Dispose.md) | Destroys the `creative_prop` and remove it from the island. |
| [IsDisposed](IsDisposed.md) | Succeeds if this object has been disposed of either via `Dispose()` or through an external system. |
| [IsValid](IsValid.md) | Succeeds if this object has not been disposed of either via `Dispose()` or through an external system. |
| [SetMesh](SetMesh.md) | Changes the Mesh used by this instance. |
| [SetMaterial](SetMaterial.md) | Changes the Material of the Mesh used by this instance. Optionally can specify which Mesh element index to apply the mat |
| [Show](Show.md) | Shows the `creative_prop` in the world and enable collisions. |
| [Hide](Hide.md) | Hides the `creative_prop` in the world and disable collisions. |
| [GetLinearVelocity](GetLinearVelocity.md) | Returns a ‘creative_prop’s linear velocity in meters/second. |
| [SetLinearVelocity](SetLinearVelocity.md) | Set a ‘creative_prop’s linear velocity in meters/second. Will not do anything if physics is disabled. |
| [ApplyLinearImpulse](ApplyLinearImpulse.md) | Apply a linear impulse to a ‘creative_prop’ with units in Newton*seconds. Will not do anything if physics is disabled. |
| [GetAngularVelocity](GetAngularVelocity.md) | Returns a ‘creative_prop’s angular velocity in radians/second. |
| [SetAngularVelocity](SetAngularVelocity.md) | Set a ‘creative_prop’s angular velocity in radians/seconds. Will not do anything if physics is disabled. |
| [ApplyAngularImpulse](ApplyAngularImpulse.md) | Apply an angular impulse to a ‘creative_prop’ with units in Newton*meter*seconds. Will not do anything if physics is dis |
| [GetMass](GetMass.md) | Returns a ‘creative_prop’s mass in kilograms. |
| [ApplyForce](ApplyForce.md) | Apply a force to a ‘creative_prop’ with units in Newtons. Will not do anything if physics is disabled. |
| [ApplyTorque](ApplyTorque.md) | Apply a torque to a ‘creative_prop’ with units in Newton*meters. Will not do anything if physics is disabled. |
| [GetDynamic](GetDynamic.md) | Get whether a ‘creative_prop’ is dynamic (affected by physics functions). |
| [SetDynamic](SetDynamic.md) | Set whether a ‘creative_prop’ is dynamic (affected by physics functions). Will not do anything if physics is disabled OR |
| [GetAnimationController](GetAnimationController.md) (extension) | Returns an `animation_controller` used to animate `Prop`. Only a subset of `creative_prop` types can be animated, though |

## Behavior in the editor
<!-- CHK:BEGIN -->
