# Moving physics creative_props from Verse (steering, teleporting, ground and collision detection)

> Summary: For moving a physics-enabled `creative_prop` from Verse as a player-driven vehicle, a drone, cargo trailing behind, or an NPC. How to apply force, teleporting, ground and collision detection, and how to stop.
> Applies to: UEFN v43.10 | Confidence: Partially verified

## Problem / Background
- The physics APIs in the digest (`GetLinearVelocity` / `SetLinearVelocity` / `ApplyLinearImpulse` / `ApplyForce` / `GetMass` / `SetDynamic` on `creative_prop`, `TeleportTo` / `SetGlobalTransform` on `creative_object`) use m/s, kg and N, and vectors are `vector3` from `/Verse.org/SpatialMath` (LUF). Nothing happens if physics is disabled (digest description). Positions for `SpawnProp` and `creative_object.TeleportTo(Position, Rotation)` are in cm and use types from `/UnrealEngine.com/Temporary/SpatialMath`, so convert when mixing them ([01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)).
- Physics takes effect 1–2 frames late, and the returned velocity jitters every frame. "Close the gap to the target in one go" and "judge by a one-frame difference" diverge or misjudge.

## Solution

### 1. Steer with a force proportional to the gap from the target velocity (Partially verified (v43.10, live session))
- Forms that failed:
  - Reading the vertical velocity and writing it straight back with `SetLinearVelocity` every frame canceled gravity, and the prop kept rising after a jump.
  - Adding the whole gap to the target velocity as `ApplyLinearImpulse` every frame overshot repeatedly because of the delay, and diverged past 200 m/s.
- The form that worked: a force proportional to the gap, `ApplyForce(gap x mass x responsiveness)`. Responsiveness was 5–8 per second. Switching to a weak value (about 1.2) after input is released gives inertia. The vertical gap is kept out of the force (the sample sets Up to 0), so gravity and collisions keep working as is.
- A complete steering sample (type-checked, v44.00). The caller is the loop in `OnSimulate`.
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

prop_steering_component<public> := class<final_super>(component):
    @editable
    var Prop<public>:?creative_prop = false
    # Response strength per second (5 to 8 is a good range)
    @editable
    var Responsiveness<public>:float = 6.0
    @editable
    var TargetSpeed<public>:float = 5.0

    # Who calls it: OnSimulate calls Steer at a fixed interval
    OnSimulate<override>()<suspends>:void =
        if (SteeredProp := Prop?):
            Direction := vector3{Forward := 1.0, Left := 0.0, Up := 0.0}
            loop:
                Steer(SteeredProp, Direction * TargetSpeed, Responsiveness)
                Sleep(0.05)

    # Pull toward the target with a force proportional to the gap (do not close the gap at once).
    # The vertical (Up) gap is set to 0 and kept out of the force, so gravity and collisions still apply. Runtime behaviour has not been checked
    Steer(SteeredProp:creative_prop, TargetVelocity:vector3, Strength:float):void =
        Diff := TargetVelocity - SteeredProp.GetLinearVelocity()
        Horizontal := vector3{Forward := Diff.Forward, Left := Diff.Left, Up := 0.0}
        SteeredProp.ApplyForce(Horizontal * SteeredProp.GetMass() * Strength)
```
- An object resting on the ground sometimes did not start moving when force was applied. Cargo trailing behind was stable with "ease the velocity toward the target (interpolate `SetLinearVelocity`)".

### 2. Add momentary forces (knockback, boost) to the actual velocity (Partially verified (v43.10, live session))
- With the control in 1, adding knockback to the "target speed" made the target decay before the actual velocity caught up, so it barely moved (about 2 m/s and 3 m at most). Add directly to the current velocity (`SetLinearVelocity(current velocity + impulse)` or `ApplyLinearImpulse`).

### 3. Teleport a physics prop with `SetGlobalTransform` (Partially verified (v43.10, live session))
- `TeleportTo` sometimes did not move the prop even when it returned success. Touching velocity or toggling physics just before or after it canceled the move, and the prop stayed stuck even without touching them. "Stop, 0.1 s, TeleportTo, 0.3 s" did not fix it either.
- Switching to `SetGlobalTransform` (on `creative_object`, using a transform from `/Verse.org/SpatialMath`) moved it reliably. Check the position before and after the move in the log (same idea as item 3 of [TeleportAndStasis](TeleportAndStasis.md)).
- A complete sample that returns the prop to its start transform (type-checked, v44.00). Use `SetGlobalTransform` to move a physics prop (same policy as [TeleportAndStasis](TeleportAndStasis.md)).
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

prop_reset_component<public> := class<final_super>(component):
    @editable
    var Prop<public>:?creative_prop = false
    @editable
    var ResetButton<public>:?button_device = false

    var StartTransform:?transform = false
    var ButtonSubscription:?cancelable = false

    # Who calls it: OnSimulate remembers the start transform, and a button press calls ResetProp
    OnSimulate<override>()<suspends>:void =
        if (StartProp := Prop?, Button := ResetButton?):
            set StartTransform = option{StartProp.GetGlobalTransform()}
            set ButtonSubscription = option{Button.InteractedWithEvent.Subscribe(OnPressed)}

    OnEndSimulation<override>():void =
        if (Subscription := ButtonSubscription?):
            Subscription.Cancel()
        set ButtonSubscription = false
        (super:)OnEndSimulation()

    OnPressed(Agent:agent):void =
        ResetProp()

    # Move a physics prop with SetGlobalTransform, not TeleportTo
    ResetProp():void =
        if (MovedProp := Prop?, Target := StartTransform?):
            MovedProp.SetGlobalTransform(Target)
```

### 4. Decide grounded by how long it has been almost still, and hold the relation to the footing as an enum (Partially verified (v43.10, live session; feel after the fix not observed in a live session))
- "Vertical velocity about 0 means grounded" also held at the apex of a jump (the prop stays near 0 for about 0.05 s), so a second jump was possible in the air. Count it as grounded after 0.1 s.
- Hold the relation to the footing as an enum (`grounded` / `falling` / `jumping`, etc.) and do not allow a jump until grounded while `jumping`. Absorb detection delay with input buffering (remember the press time and jump if grounded within a set time), and absorb just-left-the-ledge cases with coyote time.
- Receive jumps by the "moment of press" event, not "while held".

### 5. Average the velocity if you detect collisions from its change (Partially verified (v43.10, live session))
- The velocity returned by physics jittered by 4–6 m/s per frame (for example -18.5, -11.9, -15.5, -11.1). "Collision damage if the gap from the expected velocity is over 3 m/s" triggered even in empty air.
- Compare using the average of the last 2 frames and count it as a collision **only when speed drops suddenly** (multiply by 2 an impact that looks halved by averaging). Do not count it as a collision when speed rises (being pushed). Collisions with walls and the ground were still detected as before.

### 6. Do not set velocity to exactly 0 when stopping (Unverified: the symptom and the workaround were seen in a live session, the cause is a guess)
- An NPC that stops for 1 second and then charges sometimes froze for a few seconds after stopping. Assuming physics sleep, making it keep creeping toward the target very slowly while stopped did not recur in a 40-second measurement.
- Do not create a state where it "stopped but cannot do the next move (the charge)". Do not stop when the next move is not yet available.

### 7. When reusing a placed prop
- When reusing a placed prop by hiding and showing it, also stop physics while it is hidden (`SetDynamic(false)`, etc.). How to store the reference is in item 1 of [CreativePropAssetsAndSpawn](CreativePropAssetsAndSpawn.md).

## Anti-patterns
- Adding the whole gap from the target velocity as an impulse every frame. Reading the vertical velocity and writing it back every frame.
- Adding knockback to the target value of the follow control.
- Moving a physics prop with `TeleportTo` and treating the return value as success.
- Judging grounded or collision by a one-frame velocity (difference).

## Related
- [TeleportAndStasis](TeleportAndStasis.md)
- [CreativePropAssetsAndSpawn](CreativePropAssetsAndSpawn.md)
- [01_VerseLanguage/SpatialMathTypes](../01_VerseLanguage/SpatialMathTypes.md)
