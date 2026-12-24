# fort_character

> Summary: The body a player or NPC is controlling right now. To move it, hold it still, make it invulnerable or detect its elimination, get this from the `agent` first.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## When to use it
The person is an `agent` (a `player`), and that person's body is a `fort_character`. Key data that belongs to the person, such as score or belongings, by `agent`, and call `Agent.GetFortCharacter[]` only when you touch the body. `GetAgent[]` goes back from body to person; you need it when a character event should drive a device, since most device functions take an `agent`.

Health and shields ([healthful](../healthful/README.md), [shieldable](../shieldable/README.md)), damage ([damageable](../damageable/README.md)) and body position ([positional](../positional/README.md)) can all be called directly on this value. Run speed and jump height are not here; change them on components of the body's entity, such as [fort_locomotion_component](../fort_locomotion_component/README.md).

## How to use it
This example moves whoever presses a button to a start position and holds them for 3 seconds before play.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

# Moves whoever presses the button to the start position and holds them for 3 seconds
arena_entry_device := class(creative_device):
    @editable
    JoinButton:button_device = button_device{}

    # A prop that marks the start position (turn its collision off)
    @editable
    StartMarker:creative_prop = creative_prop{}

    OnBegin<override>()<suspends>:void =
        JoinButton.InteractedWithEvent.Subscribe(OnJoin)

    OnJoin(Agent:agent):void =
        spawn{Enter(Agent)}

    Enter(Agent:agent)<suspends>:void =
        if:
            Character := Agent.GetFortCharacter[]
            Character.IsActive[]
            Destination := StartMarker.GetGlobalTransform()
            Character.TeleportTo[Destination.Translation, Destination.Rotation]
        then:
            Character.SetVulnerability(false)
            Character.PutInStasis(stasis_args{AllowTurning := true})
            Sleep(3.0)
            Character.ReleaseFromStasis()
            Character.SetVulnerability(true)
        else:
            Print("Could not move to the start position")
```

`GetFortCharacter[]` also succeeds while the player is eliminated, so pair it with `IsActive[]` whenever time may have passed. Getting the body, checking it and moving it all mean "could not enter" when they fail, so they share one `if`. Nobody who failed to move ends up invulnerable or frozen.

Move first, then hold: `TeleportTo[]` fails right after `PutInStasis`. Neither the hold nor the invulnerability ends by itself, so the two lines that undo them are in the same function.

## Behavior and notes
### After a respawn
The `fort_character` is the same object after an elimination and respawn. Event subscriptions continue, and subscribing again makes each notification arrive twice. `GetEntity[]`, however, returns a different entity, so anything attached to the body must be attached again ([GetEntity](GetEntity.md)).

### Checking the current posture
`IsOnGround[]`, `IsCrouching[]` and the others succeed while the character is in that state. To wait for a landing, repeat `IsOnGround[]` with a `Sleep` in between. An eliminated character may never land, so also check `IsActive[]` or add a timeout.

While falling, both `IsInAir[]` and `IsFalling[]` succeed. In a v44.00 test that dropped a player from 150 m, `IsGliding[]` never succeeded on the way down. To catch a fall from a height, use `IsFalling[]`.

### Catching the moment a posture changes
Subscribe to `JumpedEvent()`, `CrouchedEvent()` or `SprintedEvent()`. Crouch and sprint fire both when starting and when stopping, so filter by the second value, a `logic`, when you count them.

```verse
OnCrouched(Character:fort_character, IsCrouching:logic):void =
    if (IsCrouching?):
        Print("Crouched")
```

### Finding the point the player is aiming at
The view position is the camera, not the head. In third person on v44.00 it was about 2.5 m from the body. To place something 3 m in front of the player, go along the view direction from the body, not from the view position.

```verse
# Both use /Verse.org/SpatialMath types. Positions are in cm
Body := Character.GetGlobalTransform().Translation
View := Character.GetGlobalViewTransform()
Front := Body + View.Rotation.GetForwardAxis() * 300.0
```

`GetViewLocation` and `GetViewRotation` return the same view in the older `/UnrealEngine.com/Temporary/SpatialMath` types. `GetGlobalViewTransform` is available from v44.00 ([the two sets of types](../../../uefn/01_VerseLanguage/SpatialMathTypes.md)).

### Reading speed
`GetLinearVelocity` is in m/s, and `Up` is negative while falling. Dropped from 150 m on v44.00, it read -26 after 1 second and -40 from 3 seconds on. Positions are in cm, so match the units before comparing with a speed computed from positions. The functions that set a velocity have no effect on an island without physics ([SetLinearVelocity](SetLinearVelocity.md)).

### Hiding
`Hide` only makes the body invisible. To stop damage as well, call `SetVulnerability(false)` separately. If the code that hides may be canceled, put `Show` in a `defer` so the character does not stay hidden.

### Is the player in a vehicle?
`GetVehicle[]` returns the `fort_vehicle` while riding and fails after getting out, so one call both answers the question and gives you the vehicle.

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
| Function | Description |
| --- | --- |
| `GetAgent` | Returns the `agent` that owns this body. Fails if there is none. |
| [GetEntity](GetEntity.md) | Returns the entity of the current body. It changes on respawn. |
| [IsActive](IsActive.md) | Succeeds if the character is in the world and not eliminated. |
| [EliminatedEvent](EliminatedEvent.md) | Fires on elimination, and says who did it. |
| `IsDownButNotOut` | Succeeds while downed, when teammates can still revive. |
| [TeleportTo](TeleportTo.md) | Moves the character to a position and rotation. Fails if it cannot fit there. |
| [PutInStasis](PutInStasis.md) | Holds the character still. The argument chooses whether turning, falling and emotes stay allowed. |
| `ReleaseFromStasis` | Ends stasis. |
| [SetVulnerability](SetVulnerability.md) | Sets whether the character can be damaged. `false` makes it invulnerable. |
| `IsVulnerable` | Succeeds if the character can be damaged. |
| `Show` | Makes a hidden character visible again. |
| `Hide` | Makes the character invisible. |
| `GetGlobalViewTransform` | View position and direction, with scale 1. From v44.00. |
| `GetViewLocation` | View (camera) position, in the older type. |
| `GetViewRotation` | View direction, in the older type. |
| `IsOnGround` | Succeeds while standing on the ground. |
| `IsInAir` | Succeeds while in the air. |
| `IsFalling` | Succeeds while falling. |
| `IsGliding` | Succeeds while gliding. |
| `IsFlying` | Succeeds while flying. |
| `IsInWater` | Succeeds while inside a water volume. |
| `IsCrouching` | Succeeds while crouching. |
| `JumpedEvent` | Fires on a jump. |
| `CrouchedEvent` | Fires on crouching (`true`) and on standing up (`false`). |
| `SprintedEvent` | Fires on starting to sprint (`true`) and on stopping (`false`). |
| `GetLinearVelocity` | Current velocity in m/s. |
| [SetLinearVelocity](SetLinearVelocity.md) | Replaces the velocity, in m/s. |
| `ApplyLinearImpulse` | Applies a one-off impulse in N·s. |
| `ApplyForce` | Applies a force in N. |
| `GetMass` | Mass in kg. About 91.8 for the player tested (v43.12). |
| `GetVehicle` (extension) | Returns the vehicle the character is in. Fails if it is not in one. |
| `GetPlayAnimationController` (extension) | Returns the controller used to play animations. |
| `GetFocusInterface` (extension) | Deprecated. Use [npc_actions_component](../npc_actions_component/README.md). |
| `GetNavigatable` (extension) | Deprecated. Use [npc_actions_component](../npc_actions_component/README.md). |
| `GetFortLeashable` (extension) | Deprecated. Use [guard_actions_component](../guard_actions_component/README.md). |

## Related
- [Attaching things to a person (player entity vs. character entity)](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)
- [Teleporting, turning and stasis](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)
- [Playing animations (GetPlayAnimationController)](../../../uefn/03_UI_Presentation/CharacterAnimationPlayback.md)
- [Movement workarounds](../../../uefn/04_Gameplay_Platform/CharacterMovementWorkarounds.md)
