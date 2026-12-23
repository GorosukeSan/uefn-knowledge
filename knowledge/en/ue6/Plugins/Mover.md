# Mover: modular movement with rollback prediction

> Summary: Mover is an Experimental movement plugin, a potential successor to Character Movement Component. State is not written directly; change it through modes, layered moves and instant effects. With a dedicated server, a player's move requests must be made on the client.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does
Moves actors in a way that supports network prediction and rollback. The centre is `UMoverComponent`, and movement modes and friends are swappable parts. It is Experimental and disabled by default; API and data formats may change without notice.

Main differences from Character Movement Component (CMC):
- No need for `ACharacter`. Any SceneComponent can be the root (the default movement set does assume a capsule and a skeletal mesh).
- There is no directly writable `Velocity`-like property.
- Custom input and state are added as structs, without subclassing.
- Everyone simulates on a common timeline, with clients predicting slightly ahead.

| Backend | Use |
|---|---|
| Network Prediction (default) | Ordinary networked and standalone |
| Standalone | No networking; avoids prediction cost |
| Chaos Networked Physics (ChaosMover) | Physics-driven characters |

## How to use it
### Make a moving pawn
1. Enable Mover (and MoverExamples if wanted). Dependencies such as NetworkPrediction are enabled automatically.
2. On an `APawn` subclass, make a capsule the root and add `UCharacterMoverComponent`. It registers Walking / Falling / Flying and starts in Falling (`Checked in the editor`).
3. Turn off actor movement replication (`SetReplicatingMovement(false)`).
4. Implement `IMoverInputProducerInterface` on the pawn.
5. For networked games set Network Prediction's Ticking Policy to Fixed and Simulated Proxy LOD to Interpolated.

To try it with Blueprints only, MoverExamples has sample maps and `AnimatedMannyPawn`.

### Providing input
Do not apply input on each event. Cache the values and hand them over together in `ProduceInput`, just before simulation.

```cpp
// User-side example (unverified)
void ADemoPawn::ProduceInput_Implementation(int32 SimTimeMs, FMoverInputCmdContext& Cmd)
{
    FCharacterDefaultInputs& Inputs =
        Cmd.InputCollection.FindOrAddMutableDataByType<FCharacterDefaultInputs>();
    Inputs.SetMoveInput(EMoveInputType::DirectionalIntent, CachedMoveIntent);
    Inputs.bIsJumpPressed = bJumpHeld;
    Inputs.bIsJumpJustPressed = bJumpJustPressed;
    bJumpJustPressed = false; // consume only one-shot input
}
```

`ProduceInput` runs only on the owning client and is not called again on resimulation.

### Changing state
| Goal | How |
|---|---|
| Teleport / apply velocity | `FTeleportEffect` / `FApplyVelocityEffect` |
| Dash or launch | Layered move (`FLayeredMove_LinearVelocity`, `ULaunchMoveLogic`) |
| Jump | `bIsJumpJustPressed` in input. Strength is `JumpUpwardsSpeed` (500 cm/s by default) |
| Switch mode | `QueueNextMode`, `SuggestedMovementMode` in input, or a Transition |
| Drive externally (cutscenes etc.) | Switch to external control with `SetOperationalMode` |

For a custom movement mode derive from `UBaseMovementMode` and implement `GenerateMove` (propose the move) and `SimulationTick` (apply it). Read state with `GetVelocity`, `IsOnGround`, `GetMovementModeName`, `OnLanded`, `GetPredictedTrajectory` and so on.

### Behaviour checked in the editor
- In PIE with a dedicated server, **calling `RequestMoveByVelocity` on the server-side player pawn does nothing**; calling it on the client works. AI-controlled pawns move when called on the server.
- After switching to `ExternalControl`, `SetActorLocation` applies as is, and the mode name becomes `None`.
- `BackendClass` cannot be changed on level instances. Set it on the class or Blueprint defaults.
- Python can call `jump`, `queue_next_mode` and mode/move registration, but not the queue functions that take structs for layered moves and effects.
- State tags are dot-separated: `Mover.IsOnGround`, `Mover.IsInAir`, `Mover.IsFalling`.

## How it works
There are many deprecations to handle when porting UE5-era code.
- Mode `OnGenerateMove`, `OnSimulationTick` and so on became `GenerateMove_Implementation` and `SimulationTick_Implementation`. The old names are `final`, so overriding them is a compile error.
- Queue APIs now take `FQueue*Params` structs (6.0).
- Start and end of layered moves and modifiers are `OnActivated` / `OnDeactivated` (5.9).
- `GetFutureTrajectory` is `GetPredictedTrajectory`.

The source has an entry path for Scene Graph entities, but no Mover API exposed to Verse was found (`Source-read`).

## Pitfalls
- The default movement set has no Swimming. Add the mode yourself and name it `Swimming`.
- Custom state data disappears every frame unless registered in `PersistentSyncStateDataTypes`.
- Implement `ShouldReconcile` and `Interpolate` correctly for custom data. Do not read game-thread variables inside the simulation (an inference: resimulation would diverge).
- `MaxWalkSlopeCosine` is a cosine, not an angle (0.71 by default).
- A layered move with `DurationMs = 0` runs once; a negative value means indefinite. `PreferredMode` applies only at start.
- Removing or replacing `MovementModes` entries on a level instance can break it.
- With ChaosMover, the teleport effect does not work, latency rises, and it does not sync with non-physics actors.

For debugging use the Mover category of the Gameplay Debugger, the `LogMover` log and Chaos Visual Debugger.

## Related
- [Cadence](Cadence.md)
- [Chooser_PoseSearch](Chooser_PoseSearch.md)
- [EnhancedInput](EnhancedInput.md)
