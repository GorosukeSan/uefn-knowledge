# Player teleport, rotation changes and stasis

> Summary: How to deal with `TeleportTo` / `SetGlobalTransform` / `PutInStasis` not working, drifting or leaving the player floating, and how to verify success. Use it when moving players between zones, freezing them for a presentation, or changing their facing.
> Applies to: UEFN v44.00

## Problem / Background
- Just rewriting the position leaves the pre-move velocity and airborne state, so the player drifts from the arrival point or freezes in the air.
- There are cases where `TeleportTo` returns success but the height does not change, cases where it fails by overlapping an NPC, and cases where a `SetGlobalTransform` during a jump or movement works on the server but a leftover remains on screen.
- `fort_character` has no API to change only the body's facing (yaw), and no MoveTo.
- `SetLinearVelocity` has no effect on a character on the ground or one with physics off.

## Solution

### 1. Choosing the method
Choose by target and distance.

| Target / situation | Method |
|---|---|
| Physics prop (any distance) | `SetGlobalTransform`. `TeleportTo` sometimes does not move it even when it returns success (→ item 3 of [PhysicsPropControl](PhysicsPropControl.md)) |
| Player character, short distance | Do `FortCharacter.TeleportTo[Pos, Rot]` (failable) first and verify by position difference; only on failure, `SetGlobalTransform` on the character's entity |
| Player character, long distance (entering a distant zone, end of a sequence, between zones, returning a downed player) | Write the position first with the entity's `SetGlobalTransform`, and 0.3 seconds later move again with `TeleportTo` if still 150 cm or more away. |
| Lowering in steps during stasis, or `TeleportTo` does not change the height | Write `SetGlobalTransform` to the character's entity in a few steps |
| While spectating (no character) | `Agent.Respawn(Pos, Rot)`; from v44.00 `Agent.Respawn(Transform)` (`/Verse.org/SpatialMath`) also works (→ [EliminationRespawnAndEndCondition](EliminationRespawnAndEndCondition.md)) |
| Change only the facing (body and camera) | `TeleportTo[CurrentPos, NewRot]` to the current position (the view also rotates; → item 9 (a)) |
| Move only the position (do not change the view) | Pass the current view (`GetViewRotation()`; from v44.00 also `GetGlobalViewTransform().Rotation`) as the `TeleportTo` rotation (→ item 9 (a)) |
- There are cases where the entity position and the character body position diverge, so the method must be chosen per case (in some scenes rewriting the entity alone did not move the character). Provide an option to choose either method, and check the position after arrival in the log.
- The rotation given to `TeleportTo` is overwritten by a following `SetGlobalTransform`.
- v44.00 added overloads of `fort_character.TeleportTo` / `fort_vehicle.TeleportTo` that take `vector3` / `rotation` from `/Verse.org/SpatialMath`. You can pass the value of an entity's `GetGlobalTransform()` (`/Verse.org/SpatialMath`) as is, without converting to `Temporary/SpatialMath`. `fort_character.GetGlobalViewTransform()` also returns the view's position and rotation in the same type. The v44.00 release notes deprecate `/UnrealEngine.com/Temporary/SpatialMath`, so new code should use the `/Verse.org/SpatialMath` versions.
- The digest's description of `SetGlobalTransform` says: a transform driven from outside Scene Graph, such as character movement, is corrected back to the server's value later even if written from the client with `<predicts>`. Do not write a player's position from `<predicts>`.

#### Pass an entity's transform to move (type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Characters }

# v44.00: pass the entity's transform as is
MoveToMarker<public>(Char:fort_character, Marker:entity)<transacts><decides>:void =
    T := Marker.GetGlobalTransform()
    Char.TeleportTo[T.Translation, T.Rotation]

# Caller: decide here what to do when it fails
teleport_arrive_component<public> := class<final_super>(component):
    Arrive(Agent:agent, Marker:entity):void =
        if (Char := Agent.GetFortCharacter[], MoveToMarker[Char, Marker]) {}
        else:
            Print("Could not move")
```
- In a v43.00 session, `SetGlobalTransform` on the character's entity alone did not move the character. For short distances, make the default order "`TeleportTo[]` first, verify by position difference, and write the entity only on failure", and log the arrival position. Find places that use only the old method with grep (`SetGlobalTransform` on a character's entity).
- For long-distance moves, use the opposite order: a shared function writes the position first with the entity's `SetGlobalTransform` and, 0.3 seconds later, moves again with `TeleportTo` if the player is still 150 cm or more away (logging only when it did not move). Note that for 0.3 seconds right after the move, players not yet moved are still at the original place. For large moves, it helps to create a shared entry that inserts a 1-second loading screen and can re-show it even if it is closed by a respawn or forced-move notification.

### 2. Right after arrival, remove momentum with a short stasis
- Right after arrival, `PutInStasis` and, after a short time, `ReleaseFromStasis` (works even with physics off).
- For a presentation that needs fixing (such as a preview stand): "stasis (AllowFalling=false), release on the next frame, wait for `IsOnGround[]` with an upper limit, if the horizontal offset is at or above a threshold put them back at the standing position at the landing height, then fix". Fixing in the air leaves them floating.

### 3. Verify teleport success by position difference, and use alternative points on failure
- Record the position before moving, teleport, wait 0.2 seconds, and if the distance moved is below a threshold (for example 500 cm, a value well above the roughly 2 m a walk or dash covers in 0.2 seconds), treat it as failed and try the next candidate. If the arrival point was already close, treat it as undecidable and only log it.
- If all candidates fail, cancel the entry itself (this prevents the inconsistency of "in zone A but with only zone B's state applied").
- If the return point is blocked, shift to the 8 surrounding directions and retry, and do not free the zone until the move completes.
- If an NPC spawner overlaps the landing point, it fails every time. Do not place NPCs near landing points.
- Right after a respawn the Character may not be valid yet, so retry 0.1 seconds x up to 10 times.

#### Try candidate points in order (type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Characters }

# Return value: true if any candidate succeeded in moving
# Note the types: Targets is a /Verse.org/SpatialMath transform, while Char.GetTransform() is /UnrealEngine.com/Temporary/SpatialMath (cm).
# The two types with different units are mixed here, and the threshold 500 is a value for the latter (cm)
TryTeleport<public>(Char:fort_character, Targets:[]transform)<suspends>:logic =
    for (T : Targets):
        Before := Char.GetTransform().Translation
        if (Char.TeleportTo[T.Translation, T.Rotation]) {}
        Sleep(0.2)
        After := Char.GetTransform().Translation
        Dx := After.X - Before.X
        Dy := After.Y - Before.Y
        Dz := After.Z - Before.Z
        if (Dx * Dx + Dy * Dy + Dz * Dz >= 250000.0):   # square of 500 cm
            return true
    false

# Caller: cancel the entry itself if every candidate fails
EnterStage<public>(Agent:agent, Targets:[]transform)<suspends>:void =
    if (Char := Agent.GetFortCharacter[]):
        Succeeded := TryTeleport(Char, Targets)
        if (Succeeded = false):
            Print("Every candidate failed, so cancel the entry")
```

### 4. Changing facing
- `TeleportTo` to the current position changes the yaw of the body and the camera. The body changes immediately on the server, but the camera catches up a few frames later.
- If you use the late-returning `GetViewRotation` as the per-frame reference, the correction wobbles and stutters. Use only the value at the start, and advance your own yaw by interpolation afterwards.
- Doing it in the air stops the fall and the player hovers, so wait for landing first. Calling `TeleportTo` every frame in the air cancels the fall and floats the player.

### 5. Stasis behavior
- During stasis the player does not fall even when the footing disappears. Express a floor-drop effect by moving them to the next floor with `TeleportTo`.
- Calling `TeleportTo` right after `PutInStasis`, with the stasis still applied, fails (see item 9 (c)). To change facing during stasis, use the form "release, `TeleportTo`, immediately re-fix" in the same frame.
- An animation played in the same frame becomes Interrupted, so play it 0.1 seconds later.
- Choose `stasis_args` by purpose: for filming and fixed views `{AllowTurning:=false, AllowFalling:=false, AllowEmotes:=false}` (`AllowTurning:=false` also stops the camera), and allow rotation and emotes while spectating.
- Even during stasis, the `input_action` Move / Jump / Crouch events reach Verse. You can build a setup that freezes and hides the character with stasis and moves a prop (vehicle, drone) with input ([PhysicsPropControl](PhysicsPropControl.md)). However, while a UI that receives input (a WBP with buttons) was shown, input events did not arrive (0 events). `GetViewRotation` stays constant unless the camera has been switched.

### 6. Lift before moving by velocity
- Giving velocity to a character on the ground does not move it. First lift the character's entity a few tens of cm with `SetGlobalTransform`, then `SetLinearVelocity`.
- `SetLinearVelocity` does nothing for a character with physics off.

### 7. Launching with a Skydive Volume
- `launchVelocity` is a scalar and works only when entering from the ground. Enabling it while the player stands, or entering while skydiving, does not lift them. Stop the skydive, lift once with BigJump or similar, and catch them with the Volume a little later.
- `pushForce` is local +Z (follows the Volume's rotation). Measure the axis mapping of `zoneWidth/Depth` with one bounds before computing the layout.
- Causes of unintended activation: the Trigger is still "reacts when stepped on", and `EnabledOnPhase` is still Gameplay Only.
- If you cover the whole pillar, the player can dive down by themselves during skydiving. Cover only the height you want them to wait at.

### 8. Stasis applied and released from several places goes through an "owner with reasons"
- If several places apply and release stasis directly, the side that releases it later also releases a hold applied for a different reason.
- Register per reason, and create one owner that "holds while at least one reason remains, and releases when it reaches 0", and route every place through it (the same shape as managing HUD-hiding reasons). Remember the reason applied at the entry, and always remove it at the exit.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/Characters }

stasis_reason<public> := enum{Preview, FixedView, Cutscene}

stasis_owner<public> := class:
    var Reasons<private>:[agent][]stasis_reason = map{}

    # Entry: add a reason and apply the fix
    Add<public>(Agent:agent, Reason:stasis_reason):void =
        Current := GetReasons(Agent)
        if (set Reasons[Agent] = Current + array{Reason}) {}
        Apply(Agent)

    # Exit: remove only your own reason. If other reasons remain, the stasis continues
    Remove<public>(Agent:agent, Reason:stasis_reason):void =
        Rest := for (R : GetReasons(Agent), R <> Reason) { R }
        if (set Reasons[Agent] = Rest) {}
        Apply(Agent)

    GetReasons<private>(Agent:agent)<transacts>:[]stasis_reason =
        if (Found := Reasons[Agent]):
            Found
        else:
            array{}

    Apply<private>(Agent:agent):void =
        if (Character := Agent.GetFortCharacter[]):
            if (GetReasons(Agent).Length > 0):
                Character.PutInStasis(stasis_args{})
            else:
                Character.ReleaseFromStasis()

# Caller: the component holds a single owner (managing everyone in one map), and every place that applies or removes stasis goes through it
preview_stand_component<public> := class<final_super>(component):
    StasisOwner:stasis_owner = stasis_owner{}

    # Who calls it: handlers for entering and leaving a preview stand
    EnterPreview(Agent:agent):void =
        StasisOwner.Add(Agent, stasis_reason.Preview)

    ExitPreview(Agent:agent):void =
        StasisOwner.Remove(Agent, stasis_reason.Preview)
```

### 9. More pitfalls with arrival points, order and view
- (a) **`TeleportTo` applies the rotation's yaw and pitch (digest description), so the view (camera) also rotates**. If you use it to "make them face the camera", the view takes the same orientation. If you only want to move the position, pass the current view as the rotation.
  - **According to the v44.00 release notes, applying `SetGlobalTransform` to a player character's entity now also rotates the view.** To rotate only the body and keep the view, match the rotation of the transform you write to the current view, or fix the view separately with a camera device or a Scene Graph camera.
- (b) **Do not put the arrival point inside a box with collision.** In v44.10 sessions, moving into a standard cube succeeded, but the player was pushed out to the side or the top right away. Set background boxes to `NoCollision`. Where the character is fixed, they stand even without a floor. A vehicle platform that makes the character follow with `TeleportTo` every frame also needs `NoCollision`, or it keeps colliding and shaking while riding.
- (c) **A `TeleportTo` right after `PutInStasis` fails**. Even when the second call succeeded, the height stayed as before. Move first and then `PutInStasis`. If, after landing, the difference from the target height is 50 cm or more, put the player back at the standing position.
- (d) **Specifying who to move**: with a setting to "move only people inside the target zone's Volume", nobody is sent when the Volume check finds 0 people. A setting that targets everyone is safer.
- (e) **If you return "accepted", you must finish the move**: an entry that returns success while only "remembering the plan" is dangerous. If another process runs before execution, the plan is discarded and the person is left behind. Have the caller choose "as is / land at the destination / drop off at the destination", and write the promise "once accepted, always finish moving" in the entry's comment. Also route places that teleport directly through the entry.
- (f) Stepped movement with `TeleportTo` stutters. For smooth movement see item 3 of [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md).

### 10. Moving with the teleporter device (`teleporter_device`)
- `Teleport(Agent)` means "move to this device", and `Activate(Agent)` means "move to the target group, as if they had entered this device". Both return `void`, so failure cannot be detected. On v44.00, `Teleport` on a disabled device and `Activate` with no linked destination did not move the player.
- The move may not happen if the destination is blocked by an object or a person. When tried in 2023, only about 2 people could be moved to the same teleporter at once. To move many, split the destinations or use `fort_character.TeleportTo[]` (failable) with the position-difference check of 3.
- **Move while keeping relative positions**: give both devices an effect range larger than 0 (for example 0.1), turn on keeping relative position, and drive the source with `Activate`. When tried in 2023, `Teleport` or a range of 0 did not move relatively. Other players within range move together.

## Anti-patterns
- Lifting with `TeleportTo` every tick (the screen jitters).
- Making the arrival point the inside of a box with collision.
- Calling `TeleportTo` right after `PutInStasis`.
- Treating teleport as successful from its return value alone.
- Leaving presentation mesh collision as QueryOnly (it counts as a wall for character movement and pushes the player off the arrival point; use `NoCollision`).

## Related
- [PhysicsPropControl](PhysicsPropControl.md)
- [CharacterMovementWorkarounds](CharacterMovementWorkarounds.md)
- [EliminationRespawnAndEndCondition](EliminationRespawnAndEndCondition.md)
- [NpcSpawnerDevices](NpcSpawnerDevices.md)
