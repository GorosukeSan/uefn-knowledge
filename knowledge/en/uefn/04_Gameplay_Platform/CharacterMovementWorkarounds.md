# Workarounds for flying, jump limits and smooth character movement

> Summary: How to fake a "flying state" and jump limits when Verse has no API for them (an invisible floor or a chair + `MoveTo`, a small ceiling above the head), and how to push the character smoothly with a bouncer when stepping with `TeleportTo` stutters. It also covers the movement components and the Movement Modulator Verse API added in v44.00. Read it when building vehicles, mid-air movement or dash-style gameplay.
> Applies to: UEFN v44.00 | Confidence: Partially verified (each section carries its own marker)

## Problem / Background
- `fort_character` only has `IsFlying` (read-only); there is no API to put a character into a flying state as of v44.00. `AllowFalling=false` on `PutInStasis` makes the character unable to walk.
- In v43.x there was no API to disable jumping (`JumpedEvent` is notification only). In v44.00 `fort_jump_component` is public and `enableable`, so on a character that has it, `Disable()` may stop jumping (section 4). Removing the standard controls (TraversalMapping) also stops Space / Ctrl / Shift input from reaching Verse.
- Commands that give velocity have no effect on a character with physics off (measured 0). `TeleportTo` only rewrites the position on the server, so even in small steps it reaches the client in jumps and stutters.

## Solution

### 1. Fake flight with an "invisible platform" or a "chair + `MoveTo`" (digest declarations; live-session behaviour from records on several versions)
- (a) Move an **invisible floor** (a cube, Visible=false, Collidable=true) every frame to about 3 m below the character's feet so they stand on it.
- (b) Have the character `Seat` in a **chair** (`chair_device` is a `creative_object`, so `MoveTo` / `TeleportTo` work; the model is transparent), build a velocity from the camera direction and WASD, and move it with inertia using `MoveTo`.
- Input: the presses Verse can see on `(/Fortnite.com/Input:)Character` are Jump / Crouch / Sprint / Move / Interact / WeaponPrimary and Secondary / Reload. The F key and ability inputs cannot be read. While held, use `BeginDetectEvent` / `EndDetectEvent` of `input_events`.
- In v43.x there was no API to raise movement speed (`MovementSpeedMultiplier` is for NPCs, and `SetLinearVelocity` does nothing with physics disabled), so acceleration (boost) was done by stepping with `TeleportTo`. In v44.00 consider the options in section 4 first (movement components and the Movement Modulator Verse API).
- Ground following: find the ground directly below with a point sweep and clamp the platform height to "ground + minimum clearance to maximum clearance". If the feet are 40 cm or more below the platform surface, bring them back with `TeleportTo`.
- Integrate periodic work by the time that actually elapsed. In one case the movement ran every 0.05 s but 0.1 s worth was added to the acceleration, so acceleration and deceleration applied at double strength. When investigating jitter, also remove writes of the same value every time and repeated `MoveTo` calls while stopped. Partially verified (code reading; improvement in a live session was not observed).
- Set decorative meshes such as the vehicle's base to `NoCollision` so that the boarding `TeleportTo` does not fail on collision around the platform or camera (section 9 of [TeleportAndStasis](TeleportAndStasis.md)).
- Using `chair_device` as a map key or in comparisons (for example, to reserve chairs) gives a type error (a non-comparable type). Identify chairs by something else, such as position.

### 2. To stop jumping, use a small invisible ceiling above the head
Unverified (checked up to the digest only; not observed in a live session).
- If you want Space to be "ascend" only, place a small invisible ceiling right above the head (about 60 cm square, 20 cm thick) and make it follow every frame, which limits jump height to about 30 cm.
- Possible side effects: the camera hits the ceiling and moves closer, and the boarding `TeleportTo` hits the ceiling. Adjust with the clearance value (the gap to the ceiling).

### 3. Leave smooth movement to the engine's movement (Partially verified (v43.10))
- Stepping with `TeleportTo` stutters. `SetLinearVelocity` / `ApplyLinearImpulse` have no effect on a character with physics off.
- Pushing with an **invisible bouncer**, which lets the engine's movement do the work, is smooth (an example used a forward push of 7.5 and a bounce of 3). Play the pose separately with `GetPlayAnimationController[].Play`. `TeleportTo` fails at walls and the like.
- The bouncer's hit box **scales in height too with the multiplier**. A Classic Bouncer's hit box at multiplier 1 is 830 cm half-width and 141 cm half-height, centered 160 cm above the platform. At multiplier 4 the height also becomes 4 times, and it launched even a person who was mid-jump (it looked like a double jump).
- A bouncer that is always active on the floor bounces the feet back before they touch down, so `IsOnGround` never becomes true and the "used" flag that should reset on landing is never cleared. Add bounce to the reset condition.
- Stutter in a follow camera or animation can be caused by the delivery step to the client even when the server logs look normal (no bone, collision or `MoveTo` delay). For following, it may be smoother to rely on platform mechanisms (such as grind rails; section 7 of [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)) than on the server doing `TeleportTo` every frame. Unverified (the cause has not been pinned down).

### 4. Ways added in v44.00 to change movement from Verse (v44.00 digest declarations; runtime behaviour Unverified as of v44.00)
- **Movement components split and added** (`/Fortnite.com/Characters`; all are `enableable` with `Enable` / `Disable` / `IsEnabled`):
  | component | Main values / events |
  |---|---|
  | `fort_locomotion_component` | `WalkSpeed` / `JogSpeed` (new) / `RunSpeed`, `SetAcceleration`, `SetAirControl`, `SidewaysSpeedModifier` / `BackwardSpeedModifier`, `EnterInAirEvent` / `ExitInAirEvent`. **`SprintSpeed` was removed** |
  | `fort_sprint_component` (new) | `SprintSpeed`, `SetSprintAcceleration`, `SetSprintEnergyCost` / `SetSprintJumpEnergyCost`, `SetShoulderBash`, `EnterSprintEvent` / `ExitSprintEvent` |
  | `fort_crouch_component` | `CrouchWalkSpeed` / `CrouchJogSpeed` / `CrouchRunSpeed` (the old `CrouchSpeed` was removed), `EnterCrouchEvent` / `ExitCrouchEvent` |
  | `fort_skydive_component` | Two groups, `FreeFall*` and `Diving*` (`FreeFallTerminalVelocity`, `DivingMaxLateralSpeed`, `Set*LateralFriction`, etc.), `SetMaxAcceleration`. The old `TerminalVelocity` / `MaxLateralSpeed` / `LateralFriction` were removed (Build-verified (v44.00): Unknown member) |
  | `fort_jump_component` | `JumpVelocity`, `SetJumpChainInterval`, `JumpChainVelocityScalars`, `JumpEvent` |
  | `fort_slide_component` / `fort_mantle_component` / `fort_hurdle_component` / `fort_boosted_jump_component` (new) | Slide top speed, minimum height for mantling, automatic hurdling of obstacles, boosted jump from cliffs. Each has Events |
  | `fort_strafe_component` (new, 44.00) | `SetTargetLock(?entity)`. Faces the camera direction (or a fixed target). When removed, faces the movement direction |
  | `fort_glide_component` / `fort_swim_component` / `fort_down_but_not_out_component` | Gliding, swimming, downed state |
- **Stopping jumps**: `Disable()` on `fort_jump_component` may work (Unverified). Try it before the small ceiling in section 2. To stop running, crouching or mantling, `Disable()` the corresponding component.
- **These components are on `fort_player_character`** (the entity prefab of your own player character; it has `LocomotionComponent` / `SprintComponent` / `JumpComponent` / `CrouchComponent` / `SlideComponent` / `MantleComponent` / `SkydiveComponent` / `StrafeComponent` / `CosmeticLoadoutComponent` and so on as fields). The v44.00 release notes say Custom Player Character (Fort Player Template + Cosmetic API) is a regular feature. In v43.00 the default player character entity had no `fort_locomotion_component`. Whether the default player gets them in v44.00 is Unverified. In v44.10, the entity of a playing player also had `fort_locomotion_component` and others (Partially verified (v44.10, live session); [WildlifeEntities](WildlifeEntities.md), section 5). Check whether they exist, for example with `FindDescendantComponents(fort_sprint_component)` on the player's entity, before using them.
- **Verse API of the Movement Modulator device** (added in v44.00): `ApplyMovementSpeed(Agent, movement_modulator_speed{SpeedMultiplier, Duration})` / `ClearMovementSpeed(Agent)` (removes only the speed effect, not momentum or impulse), `Activate` / `Deactivate` / `DeactivateForAll`, `var Speed:?movement_modulator_speed`, `var Impulse:?movement_modulator_impulse` (only forward and up take effect; `ShouldUseInstigatorForward`), `ResetDelay`, `ShouldAffectPlayers` / `ShouldAffectNPCs`, and visual settings. With one device you can apply an acceleration with a per-person multiplier and duration from Verse.

Boost (type-checked, v44.00; runtime behaviour Unverified). A device that holds `boost_example` references a Movement Modulator and applies 1.5x for 3 seconds.

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

boost_example := class(creative_device):

    @editable
    Modulator : movement_modulator_device = movement_modulator_device{}

    # Called from the caller side (for example a button event)
    Boost(Agent : agent) : void =
        Modulator.ApplyMovementSpeed(Agent, movement_modulator_speed{SpeedMultiplier := 1.5, Duration := 3.0})

    # Remove only the speed effect
    StopBoost(Agent : agent) : void =
        Modulator.ClearMovementSpeed(Agent)
```
- An overload of `fort_character.TeleportTo` taking `/Verse.org/SpatialMath` types was added ([TeleportAndStasis](TeleportAndStasis.md)).

### 4-2. Movement changes listed in the v44.10 release notes (official docs; Unverified in a live session and in the digest)
- A Fortnite character entity no longer starts freefall or deploys the glider while the skydive component is disabled. Calling `Disable()` on `fort_skydive_component` may work when you want to stop falling or keep the glider from opening (Unverified).
- Problems with gliding during target lock and with facing a target that is too far away were fixed.

### 4-3. Mechanics of the character template and choosing the pawn (official docs; not observed in a live session)
- **Rules shared by mechanics**: one Scene Graph component per mechanic. Each value can be read publicly and is changed with a `<transacts>` setter. Numeric `@editable` values have a minimum of 0. Every mechanic can be turned on and off at runtime. Units are cm/s for speed, cm for height, cm/s² for acceleration and 1/s for friction.
- **`fort_player_character` has all the mechanics in the table of 4 attached**. Disabling or removing one removes that behaviour. For example, disabling `fort_skydive_component` **also makes the glider unavailable** (the glider can only be deployed while skydiving is possible). `fort_glide_component` has `GliderRedeploy` (redeploy in mid-air), `MinimumDeployHeight` and `AutoDeployHeight`.
- Removing `fort_strafe_component` makes the character face the movement direction instead of the camera direction (while `TargetLock` is active it circles the target). `fort_hurdle_component` has `AutoHurdle` and `HurdleOverJumpableObjects`, `fort_slide_component` has `SlideKick` (sliding damages enemies), and `fort_sprint_component` has `ShoulderBash` (sprinting breaks closed doors).
- `fort_down_but_not_out_component`: instead of being eliminated at once, the character goes down (crawling at `MaxSpeed`) and is revived when a teammate holds for `TimeToRevive` seconds. With `Revivable` set to false it cannot be revived. `PercentageHealthAfterRevive` is the health ratio after revival.
- `JumpChainInterval` and `JumpChainVelocityScalars` of `fort_jump_component` are the interval and penalty of consecutive jumps (index 0 is the first). `fort_locomotion_component.AirControl` ranges from 0.0 to 1.0.
- **Pawn Selection** (project settings > Character Template Class): with physics disabled you can choose Default / None (a light camera-only pawn with no body) / your own character template / `fort_player_character`. With physics (Enable Physics (Beta)) enabled you can choose Physics Character and None. Changing physics changes the selection, so decide physics in Island Settings first. Neither the physics setting nor this dropdown can be changed during PIE or while an edit session is connected.
- Your own character template is an entity prefab and applies only to the Default pawn (None and NewtonPawn ignore it). It is applied when a player gets a pawn (spawn or respawn), and the player's entity is carried over rather than recreated on respawn. It is also applied, once the island settings arrive, to players who joined before that.
- How to make one: choose `fort_player_character` as the parent of an entity prefab, put the outfit in `CosmeticLoadout` of `fort_cosmetic_loadout_component` under `OutfitCosmeticCategory`, and select it in the project settings. You can also place the prefab directly in the level.
- Star Wars Force powers are entities that can be handled as hotbar items (item 12 of [ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md)).

### 5. How to hold a platform that has collision
Unverified (not observed in a live session).
- When generating a platform during an animation, collision that always travels with it keeps colliding. While deploying, keep it directly under the world (collision on); after deploying, make it a child of the character with collision off; when the character gets off, return it to the world and leave it as a platform, and delete it outside the volume. Before deleting, move it to the world and then play the stow animation.

### 6. While temporarily taking someone off a vehicle to emote, lay a wide invisible floor
Unverified (cause identified by reading code; not observed in a live session).
- While temporarily taking a character off a vehicle (chair) in mid-air to emote, if the only collision is the small prop that stopped the platform (about 1 m × 0.7 m), the character slips off from the bounce of dismounting, position drift or animation movement and falls to the ground.
- Before dismounting, lay a wide invisible floor (for example 4 m × 4 m, configurable) at foot height (standing position − foot offset − 2 cm), and always delete it in one function that every path that ends the sequence passes through (re-board / finish / item disappears).
- The small prop does not work as a platform while it is mid-deploy animation (combine with the section 5 approach of "collision on while deploying").

### 7. Launching a player (knockback)
- **Using a Movement Modulator**: call `Activate(Agent)` on the player who was hit. The device can stay somewhere out of sight (Unverified).
  - The direction depends on `ShouldUseInstigatorForward` of `movement_modulator_impulse`: true is relative to the player's forward, false to the device's forward (description in the v44.00 digest). To launch away from the attacker, set it to false, rotate the device toward the desired direction and then `Activate` (Unverified).
  - Since v44.00 the strength can be changed from Verse through `var Impulse` (digest declaration). You may not need several devices with different strengths (Unverified).
- **On an island with physics enabled**, use `ApplyLinearImpulse` (N·s) / `ApplyForce` (N) of `fort_character`. Nothing happens with physics disabled (description in the v44.00 digest).
  - `ApplyForce` may have no effect while grounded. There is a report that lifting the character with a Movement Modulator `Activate`, then `Sleep(0.1)`, then `ApplyForce` launched them (Unverified). Lifting before giving velocity is the same point as item 6 of [TeleportAndStasis](TeleportAndStasis.md).

### 8. A person carried on a chair looks different to them and to others (Unverified)
- When you move someone seated on a `chair_device` with `MoveTo`, it looks lag-free to the seated player but slightly delayed on other players' screens. For looks such as riding on another character's back, check a third person's screen too.

## Anti-patterns
- Removing the standard controls (TraversalMapping) entirely to implement flight or jump limits (other inputs stop arriving too).
- Still calling `Locomotion.SetSprintSpeed` / `Crouch.SetCrouchSpeed` / `Skydive.SetTerminalVelocity` as in v43.x (removed in v44.00).
- Stepping `TeleportTo` in small increments every frame and expecting smooth movement.
- Keeping a bouncer with a raised multiplier active in the air without checking how the height changes.

## Related
- [TeleportAndStasis](TeleportAndStasis.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
- [ApiVersionMigration](ApiVersionMigration.md)
