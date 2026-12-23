# fort_character

> Summary: Main API implemented by Fortnite characters.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
# Main API implemented by Fortnite characters.
fort_character<native><public> := interface<unique><epic_internal>(positional, healable, healthful, damageable, shieldable, game_action_instigator, game_action_causer):
    # Returns the agent associated with this `fort_character`. Use this when interacting with APIs that require an `agent` reference.
    GetAgent<public>()<transacts><decides>:agent

    # Signaled when this `fort_character` is eliminated from the match.
    EliminatedEvent<public>():listenable(elimination_result)

    # Returns the rotation where this `fort_character` is looking or aiming at.
    GetViewRotation<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)rotation

    # Returns the location where this `fort_character` is looking or aiming from.
    GetViewLocation<public>()<transacts>:(/UnrealEngine.com/Temporary/SpatialMath:)vector3

    @available {MinUploadedAtFNVersion := 4400}
    # Returns the transform this `fort_character` is looking or aiming from, with identity scale.
    GetGlobalViewTransform<public>()<transacts>:(/Verse.org/SpatialMath:)transform

    # Signaled when this `fort_character` jumps. Returns a listenable with a payload of this `fort_character`.
    JumpedEvent<public>():listenable(fort_character)

    # Signaled when this `fort_character` changes crouch state.
    # Sends `tuple` payload:
    #  - 0: the `fort_character` that changed crouch states.
    #  - 1: `true` if the character is crouching. `false` if the character is not crouching.
    CrouchedEvent<public>():listenable(tuple(fort_character, logic))

    # Signaled when this `fort_character` changes sprint state.
    # Sends `tuple` payload:
    #  - 0: the `fort_character` that changed sprint state.
    #  - 1: `true` if the character is sprinting. `false` if the character stopped sprinting.
    SprintedEvent<public>():listenable(tuple(fort_character, logic))

    # Succeeds if this `fort_character` is in the world and has not been eliminated. Most fort_character actions will silently fail if this fails. Please test IsActive if you want to handle these failure cases rather than allow them to silently fail.
    IsActive<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is in the 'Down But Not Out' state. In this state the character is down but can still be revived by teammates for a period of time.
    IsDownButNotOut<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is crouching.
    IsCrouching<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is standing on the ground.
    IsOnGround<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is standing in the air.
    IsInAir<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is inside water volume.
    IsInWater<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is in falling locomotion state.
    IsFalling<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is in gliding locomotion state.
    IsGliding<public>()<transacts><decides>:void

    # Succeeds if this `fort_character` is in flying locomotion state.
    IsFlying<public>()<transacts><decides>:void

    # Puts this `fort_character` into stasis, preventing certain types of movement specified by `Args`.
    PutInStasis<public>(Args:stasis_args)<transacts>:void

    # Release this `fort_character` from stasis.
    ReleaseFromStasis<public>()<transacts>:void

    # Sets this `fort_character` visibility to visible.
    Show<public>():void

    # Sets this `fort_character` visibility to invisible.
    Hide<public>():void

    # Control if this `fort_character` can be damaged.
    SetVulnerability<public>(Vulnerable:logic)<transacts>:void

    # Succeeds if this `fort_character` can be damaged. Fails if this `fort_character` cannot be damaged.
    IsVulnerable<public>()<transacts><decides>:void

    # Teleports this `fort_character` to the provided `Position` and applies the yaw and pitch of `Rotation`. Will fail if the `Position` specified is e.g. outside of the playspace or specifies a place where the character cannot fit.
    TeleportTo<public>(Position:(/UnrealEngine.com/Temporary/SpatialMath:)vector3, Rotation:(/UnrealEngine.com/Temporary/SpatialMath:)rotation)<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4400}
    # Teleports this `fort_character` to the provided `Position` and applies the yaw and pitch of `Rotation`. Will fail if the `Position` specified is e.g. outside of the playspace or specifies a place where the character cannot fit.
    TeleportTo<public>(Position:(/Verse.org/SpatialMath:)vector3, Rotation:(/Verse.org/SpatialMath:)rotation)<transacts><decides>:void

    # Returns the entity associated with this `fort_character`. Use this when interacting with APIs that require an `entity` reference.
    GetEntity<public>()<transacts><decides>:entity

    # Returns a ‘fort_character’s linear velocity in meters/second.
    GetLinearVelocity<public>()<reads>:(/Verse.org/SpatialMath:)vector3

    # Set a ‘fort_character’s linear velocity in meters/second. Will not do anything if physics is disabled.
    SetLinearVelocity<public>(LinearVelocity:(/Verse.org/SpatialMath:)vector3):void

    # Apply a linear impulse to a ‘fort_character’ with units in Newton*seconds. Will not do anything if physics is disabled.
    ApplyLinearImpulse<public>(LinearImpulse:(/Verse.org/SpatialMath:)vector3):void

    # Returns a ‘fort_character’s mass in kilograms.
    GetMass<public>()<reads>:float

    # Apply a force to a ‘fort_character’ with units in Newtons. Will not do anything if physics is disabled.
    ApplyForce<public>(Force:(/Verse.org/SpatialMath:)vector3):void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetAgent](GetAgent.md) | Returns the agent associated with this `fort_character`. Use this when interacting with APIs that require an `agent` ref |
| [EliminatedEvent](EliminatedEvent.md) | Signaled when this `fort_character` is eliminated from the match. |
| [GetViewRotation](GetViewRotation.md) | Returns the rotation where this `fort_character` is looking or aiming at. |
| [GetViewLocation](GetViewLocation.md) | Returns the location where this `fort_character` is looking or aiming from. |
| [GetGlobalViewTransform](GetGlobalViewTransform.md) | Returns the transform this `fort_character` is looking or aiming from, with identity scale. |
| [JumpedEvent](JumpedEvent.md) | Signaled when this `fort_character` jumps. Returns a listenable with a payload of this `fort_character`. |
| [CrouchedEvent](CrouchedEvent.md) | Signaled when this `fort_character` changes crouch state. Sends `tuple` payload: - 0: the `fort_character` that changed |
| [SprintedEvent](SprintedEvent.md) | Signaled when this `fort_character` changes sprint state. Sends `tuple` payload: - 0: the `fort_character` that changed |
| [IsActive](IsActive.md) | Succeeds if this `fort_character` is in the world and has not been eliminated. Most fort_character actions will silently |
| [IsDownButNotOut](IsDownButNotOut.md) | Succeeds if this `fort_character` is in the 'Down But Not Out' state. In this state the character is down but can still |
| [IsCrouching](IsCrouching.md) | Succeeds if this `fort_character` is crouching. |
| [IsOnGround](IsOnGround.md) | Succeeds if this `fort_character` is standing on the ground. |
| [IsInAir](IsInAir.md) | Succeeds if this `fort_character` is standing in the air. |
| [IsInWater](IsInWater.md) | Succeeds if this `fort_character` is inside water volume. |
| [IsFalling](IsFalling.md) | Succeeds if this `fort_character` is in falling locomotion state. |
| [IsGliding](IsGliding.md) | Succeeds if this `fort_character` is in gliding locomotion state. |
| [IsFlying](IsFlying.md) | Succeeds if this `fort_character` is in flying locomotion state. |
| [PutInStasis](PutInStasis.md) | Puts this `fort_character` into stasis, preventing certain types of movement specified by `Args`. |
| [ReleaseFromStasis](ReleaseFromStasis.md) | Release this `fort_character` from stasis. |
| [Show](Show.md) | Sets this `fort_character` visibility to visible. |
| [Hide](Hide.md) | Sets this `fort_character` visibility to invisible. |
| [SetVulnerability](SetVulnerability.md) | Control if this `fort_character` can be damaged. |
| [IsVulnerable](IsVulnerable.md) | Succeeds if this `fort_character` can be damaged. Fails if this `fort_character` cannot be damaged. |
| [TeleportTo](TeleportTo.md) | Teleports this `fort_character` to the provided `Position` and applies the yaw and pitch of `Rotation`. Will fail if the |
| [GetEntity](GetEntity.md) | Returns the entity associated with this `fort_character`. Use this when interacting with APIs that require an `entity` r |
| [GetLinearVelocity](GetLinearVelocity.md) | Returns a ‘fort_character’s linear velocity in meters/second. |
| [SetLinearVelocity](SetLinearVelocity.md) | Set a ‘fort_character’s linear velocity in meters/second. Will not do anything if physics is disabled. |
| [ApplyLinearImpulse](ApplyLinearImpulse.md) | Apply a linear impulse to a ‘fort_character’ with units in Newton*seconds. Will not do anything if physics is disabled. |
| [GetMass](GetMass.md) | Returns a ‘fort_character’s mass in kilograms. |
| [ApplyForce](ApplyForce.md) | Apply a force to a ‘fort_character’ with units in Newtons. Will not do anything if physics is disabled. |
| [GetVehicle](GetVehicle.md) (extension) | Returns the `fort_vehicle` for `InCharacter`. Fails if `InCharacter` is not associated with a `fort_vehicle`. |
| [GetFocusInterface](GetFocusInterface.md) (extension) | Get the focus_interface interface for the specified character. |
| [GetFortLeashable](GetFortLeashable.md) (extension) | Get the current fort_leashable interface for the specified character. |
| [GetNavigatable](GetNavigatable.md) (extension) | Get the navigatable interface for the specified character |
| [GetPlayAnimationController](GetPlayAnimationController.md) (extension) | Get the play_animation_controller for the specified character. |

## Behavior in the editor
- Partially verified (v43.12, in the editor): `Kinds of components attached to the character's entity` → `other,transform,other,other,other,other,other`
- Partially verified (v43.12, in the editor): `The kinds of components attached to the player (the agent's entity) and to the character's entity` → `player(agent)=other,other,other | character=other,transform,other,other,other,other,other | playerChildren=1`
<!-- CHK:BEGIN -->

## Notes
- The entity returned by `GetEntity[]` becomes a different object on each respawn (verified (v44.10, in the editor)). Tags, children and components you added are not carried over. `fort_character` itself stays the same object, and a saved value and a `EliminatedEvent` subscription keep working. So comparing only `fort_character` does not tell you they came back (detect it by a break in `IsActive[]` or a different entity). → PlayerEntity
