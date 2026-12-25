# Runtime symptoms and their causes (quick reference)

> Summary: For when the build passes but the game does not behave as expected: values do not change, events do not arrive, code stops, buttons do not respond. Look up the symptom to find likely causes, the first fix to try and the page with the details.
> Applies to: UEFN v44.10 (rows that name a version describe that version; the rest v43.00 to v44.10)

## Problem / Background
- If the build shows an error number and message, look it up by number in [Compile error numbers and workarounds](CompileErrorCodes.md). This page is about what happens after the build passes.
- First find out how far the code gets with the steps below, then look for the row closest to your symptom. When the same symptom appears in consecutive rows, they are in the order that is easiest to check.

## Solution

### Finding how far the code gets

Put a `Print` before and after the suspicious code. The question is which of these three it is.

| Case | What the log shows | Where to look next |
|---|---|---|
| Not called | The `Print` at the top of the code does not appear | The subscription, where the event is sent, and the placement of components and devices |
| Stopped by a condition | The top one appears, but the `Print` inside the condition does not | Split the conditions one by one, and add a `Print` on the failing side too |
| Rolled back | The code ran, but the value is unchanged when read later | Writes called inside an `if` condition or `not` |

```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Counts button presses. Add it to an entity and set Button to the button you want to check
press_probe_component<public> := class<final_super>(component):
    @editable
    Button:button_device = button_device{}

    @editable
    NeededPresses:int = 3

    var Presses:int = 0
    var PressHandle:?cancelable = false

    OnSimulate<override>()<suspends>:void =
        (super:)OnSimulate()
        set PressHandle = option{Button.InteractedWithEvent.Subscribe(OnPressed)}
        Print("[press_probe] subscribed")

    OnEndSimulation<override>():void =
        if (Handle := PressHandle?):
            Handle.Cancel()
        set PressHandle = false
        (super:)OnEndSimulation()

    # Writes first, then returns whether the threshold was reached
    AddPress()<transacts>:logic =
        set Presses += 1
        logic{Presses >= NeededPresses}

    OnPressed(Agent:agent):void =
        Print("[press_probe] 1 called Presses={Presses}")
        if (Character := Agent.GetFortCharacter[], Character.IsActive[]):
            # Call the write outside a condition. It is committed here
            Reached := AddPress()
            Print("[press_probe] 2 passed the condition and wrote Presses={Presses}")
            if (Reached?):
                Print("[press_probe] 3 reached the threshold")
        else:
            Print("[press_probe] stopped by the condition: no active character")
```

(type-checked, v44.10)

This component counts button presses.

- If "subscribed" appears but "1 called" does not, the problem is the button's settings or placement. If "stopped by the condition" appears, the handler is called but does not pass the condition.
- If `Presses` goes up by one between "1" and "2", the write is committed. As an experiment, drop `Reached` and call it inside the condition as `if (AddPress()?):`. Until the threshold is reached the condition fails, so the `set` is rolled back too and `Presses` stays 0.
- The outer condition has an `else` because we want to log the reason when it fails. The `Reached?` test is nested so that the count stays even when the threshold is not reached.
- A `Print` in code that was rolled back has `(Rolling Back)` in the log, which is another clue ([Rollback in failure contexts](FailableRollback.md)). A fixed prefix such as `[press_probe]` at the start of each `Print` makes the log easier to filter ([04_Gameplay_Platform/PlaytestVerificationAndLogging](../04_Gameplay_Platform/PlaytestVerificationAndLogging.md), section 2).

### Values or positions do not change

| Symptom | Likely cause | First fix to try | Details |
|---|---|---|---|
| A counter does not go up, or something you moved does not move | A function that writes was called inside an `if` condition, and the condition failed and rolled it back | Call it outside the condition and only test the return value in the `if` | [Rollback in failure contexts](FailableRollback.md), section 1 |
| The call succeeds, but the position or value stays the same | It was called as `if (not X[])`. Anything inside `not` is rolled back even on success | Receive it with `logic{X[]}` outside the condition, then test the result | [Rollback in failure contexts](FailableRollback.md), section 2 |
| A condition never holds and always goes to `else` | Values of different types were compared with `=` (`0 = 0.0`, or `Opt = 42` for an option) | Make both sides the same type. For an option, write `Opt? = 42` | [Pitfalls in comparison, numbers and strings](EqualityAndNumericPitfalls.md), section 1 |
| Changing a value you took out does not change the original | Structs, arrays, maps and tuples are copied on assignment and when passed as arguments | Hold state you want to share in a class | [Rules for values vs. references, mutability and containers](MutabilityAndContainers.md), section 1 |
| Right after a move, the player is at the old place or part of the way | The destination is above the floor (happens with both `TeleportTo` and `SetGlobalTransform`) | Match the destination to the floor height. If you cannot, wait for the landing and move once more, sideways only | [04_Gameplay_Platform/TeleportAndStasis](../04_Gameplay_Platform/TeleportAndStasis.md), item 1 |
| `TeleportTo` succeeds, but the prop does not move | It was used on a `creative_prop` with physics enabled (v43.10) | Switch to `SetGlobalTransform` and check the positions before and after in the log | [04_Gameplay_Platform/PhysicsPropControl](../04_Gameplay_Platform/PhysicsPropControl.md), section 3 |
| Setting a velocity with `SetLinearVelocity` does not launch anything | Physics is off, or a value meant as cm/s was passed where the unit is m/s | Enable physics and pass the value in m/s | [Gotchas in the behaviour of APIs called from Verse](ApiBehaviorGotchas.md), section 3 |
| Moving a prefab spawned at runtime leaves its visuals behind | It was moved in `OnBeginSimulation` of the root component (v43.00) | Move it in `OnSimulate`, after `Sleep(0.0)` | [02_SceneGraphDesign/ComponentLifecycle](../02_SceneGraphDesign/ComponentLifecycle.md), section 2 |
| Adding a component or child entity to a player does nothing | They do not attach to the player entity, and no error appears (v44.10) | Add them to the character entity (`GetFortCharacter[].GetEntity[]`) | [02_SceneGraphDesign/PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md) |

### Events do not arrive, or arrive twice

| Symptom | Likely cause | First fix to try | Details |
|---|---|---|---|
| You call `Signal`, but the waiting side does not wake up | Nobody was in `Await` at that moment. A `Signal` is not queued | Record the state in a variable, then `Signal`; the side that wakes up reads the state | [Semantics of event and task](EventAndTaskSemantics.md), section 1 |
| You send a `scene_event`, but the other side does not get it | The receiver is on a sibling entity. `SendUp` reaches only ancestors and `SendDown` only descendants | Go through a common parent, or `SendDown` from the SimulationEntity | [02_SceneGraphDesign/SceneEventRouting](../02_SceneGraphDesign/SceneEventRouting.md), section 1 |
| A `scene_event` reaches some receivers but not others | `OnReceive` of a component on the way returned `true`, so it does not go on to the next entity | Return `false` for events meant for everyone | [02_SceneGraphDesign/SceneEventConsumption](../02_SceneGraphDesign/SceneEventConsumption.md), section 2 |
| A handler you subscribed is never called | `Subscribe` was called inside a condition that failed, so the subscription is undone too | Subscribe and store the `cancelable` outside the failure context | [Managing the cancelable from Subscribe](SubscriptionLifecycle.md), section 5 |
| After several rounds, a handler runs two or three times | The return value of `Subscribe` was discarded, so subscriptions from earlier rounds remain | Keep the `cancelable`s and cancel them together at the end | [Managing the cancelable from Subscribe](SubscriptionLifecycle.md), section 1 |
| One crouch or one key press runs the code twice | `CrouchedEvent` also fires on standing up, and `TriggerActivationEvent` also on key release | Filter crouching with `Payload(1)?`, and use `BeginDetectEvent` for the moment of the press | [Gotchas in the behaviour of APIs called from Verse](ApiBehaviorGotchas.md), section 1 |

### Code stops, never ends, or leaves things behind

| Symptom | Likely cause | First fix to try | Details |
|---|---|---|---|
| With `race`, the game ends right after it starts | A function that should wait returned at once, for example because getting the character failed | Make a branch whose prerequisites are missing wait with `Sleep(Inf)` | [Using race / sync / branch and where they bite](RaceSyncBranch.md), section 1 |
| Code waiting for completion stays stuck forever | An elimination or forced teleport removed the UI, and the completion event was never sent | Send the notice on every way of ending, or add a timeout | [Semantics of event and task](EventAndTaskSemantics.md), section 6 |
| "Close after 3 seconds" also closes the next display | A delayed task from an earlier `spawn` is still running | Advance a generation number, and act only if it is still the same on waking | [Invalidating spawned delayed work with a generation number](SpawnGenerationGuard.md), section 1 |
| A display or flag stays on and is not restored | The path for leaving or being interrupted skips the cleanup | Write `defer` right after starting, then wait with `race` | [Centralizing cleanup with defer](DeferCleanup.md), section 1 |
| You wrote a `defer`, but the cleanup does not run | In a session without Verse VM, the task was stopped while waiting in a `race`, `sync` or `rush` in the same function as the `defer` (v44.10) | Move the `race` to another function and call it from the function that has the `defer` | [Centralizing cleanup with defer](DeferCleanup.md), section 4 |
| Saving or sending disappears halfway | It was started with `branch`, which is cancelled when the caller's task ends. In a session with "Use Verse VM" off, it stops as soon as the function containing the `branch` ends (v44.10) | Start work that must finish with `spawn` | [Concurrency rules](ConcurrencyRules.md), section 5 |
| All Verse on the island stops | A `loop` with no wait and no `break`, a `loop` that waits in only one branch of an `if`, self-recursion, a cycle of `scene_event`s and so on | List the places that match these shapes with a script, then read them | [Control-flow pitfalls](ControlFlowPitfalls.md), section 8 |

### Screens and buttons

| Symptom | Likely cause | First fix to try | Details |
|---|---|---|---|
| Pressing a button does not reach Verse | Another WBP has an event name that differs only in case (such as `OKEvent` and `OkEvent`) | Search the event names in the digest ignoring case, and rename one of them | [03_UI_Presentation/UMGHitTestAndLayout](../03_UI_Presentation/UMGHitTestAndLayout.md), section 8 |
| Pressing a button does not reach Verse | A frame or background image is in front of the button and takes the click | Raise the `zOrder` of the button, or make the image HitTestInvisible | [03_UI_Presentation/UMGHitTestAndLayout](../03_UI_Presentation/UMGHitTestAndLayout.md), section 1 |
| Confirm does not work, only on a gamepad | The WBP has no default focus, or the button was hidden when `SetFocus` was called | Set the focus target in the class defaults, and call `SetFocus` after showing the button | [03_UI_Presentation/GamepadFocusNavigation](../03_UI_Presentation/GamepadFocusNavigation.md), section 6 |
| A UMG animation does not play | The Condition is an equality such as `Equal 1`, but the trigger value keeps counting up | Use "More Than 0", or alternate the trigger between 1 and 2 | [03_UI_Presentation/UMGAnimationTrigger](../03_UI_Presentation/UMGAnimationTrigger.md), section 1 |
| A UMG animation does not play | The value was changed right after `AddWidget` and was treated as the initial value | Wait about 0.1 seconds before writing the value | [03_UI_Presentation/UMGAnimationTrigger](../03_UI_Presentation/UMGAnimationTrigger.md), section 2 |
| The coin or progress display differs from the real value | The value carried by the notice was shown as is, and one notice was missed | Use the notice only as a signal, and re-read the source value right before waiting | [03_UI_Presentation/UIStateSynchronization](../03_UI_Presentation/UIStateSynchronization.md), section 1 |
| The HUD you hid is still shown | Another piece of code restores the HUD in the same frame | Wait one frame with `Sleep(0.0)`, check that the player is still a target, then hide it | [03_UI_Presentation/UIStateSynchronization](../03_UI_Presentation/UIStateSynchronization.md), section 3 |
| The HUD you hid comes back later by itself | Another feature restores everyone's HUD on a global notice such as a respawn | Record who you hid it for, and restore only those players | [03_UI_Presentation/FortniteHUDControl](../03_UI_Presentation/FortniteHUDControl.md), section 2 |
| Esc and E do not work even after the screen is closed | `MenuNavigationMapping` was left added (v43.10) | Count the screens that use it, and remove it when the count reaches 0 | [03_UI_Presentation/MenuInputMapping](../03_UI_Presentation/MenuInputMapping.md), section 5 |

### Collision and zones

| Symptom | Likely cause | First fix to try | Details |
|---|---|---|---|
| `EntityEnteredEvent` does not arrive when someone enters the zone | `Queryable` is false, or an imported mesh has no simple collision. In v43.00 it also does not arrive when `Collidable` is false | Set `Queryable` to true and give the mesh a box as simple collision | [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md), section 2 |
| `EntityEnteredEvent` does not arrive when someone enters the zone | The spawner is inside the zone, so the player was inside from the start | After round start or respawn, check by position whether the player is inside | [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md), section 9 |
| People who enter a detection zone are pushed out | The standard cube is used as the zone (v44.10) | Use a mesh whose collision profile is Overlap | [02_SceneGraphDesign/VolumeZoneDesign](../02_SceneGraphDesign/VolumeZoneDesign.md) |
| People still bump into something with `Collidable` set to false | Whether people are stopped is decided by `Queryable` (v44.10) | Set `Queryable` to false. This also stops enter and exit detection | [02_SceneGraphDesign/MeshCollision](../02_SceneGraphDesign/MeshCollision.md) |
| People pass through a `collision_box` you placed | A `collision_box` is a shape to pass to collision queries, not a wall (v44.10) | Build the wall with a mesh and set `Visible` to false | [02_SceneGraphDesign/MeshCollision](../02_SceneGraphDesign/MeshCollision.md) |
| Something that should be interactable does not respond | In v43.12 or earlier, the `interactable_component` was disabled before the game started | Leave it enabled and block it with `CanInteract`, or run v44.00 or later | [02_SceneGraphDesign/InteractableComponentFixes](../02_SceneGraphDesign/InteractableComponentFixes.md), section 2 |

### Camera, sound and effects

| Symptom | Likely cause | First fix to try | Details |
|---|---|---|---|
| Playing an animation gives Error at once | -1 was passed as `PlayCount` | Pass a large finite value such as 1000, and call `Stop()` when it is no longer needed | [03_UI_Presentation/CharacterAnimationPlayback](../03_UI_Presentation/CharacterAnimationPlayback.md), section 1 |
| A camera you added cannot be removed | The `cancelable` returned by `AddCamera` was discarded | Keep it per player, and call `Cancel()` when switching or when the player leaves | [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md), section 1 |
| A sequence does not play with `Play()` without arguments | The device is set to an audience other than Everyone | Pass the player to show it to with `Play(Agent)` | [03_UI_Presentation/CinematicSequenceDevice](../03_UI_Presentation/CinematicSequenceDevice.md), section 1 |
| Reapplying a mixer keeps the previous volume | `DeactivateMix()` and `ActivateMix()` were called in the same frame | Leave about 0.2 seconds between them | [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md), section 4 |
| Changing a material value does not change how the prop looks | The value was changed on the same instance and `SetMaterial` was called again (v43.10) | Create and apply a new instance each time the value changes | [03_UI_Presentation/MaterialParametersFromVerse](../03_UI_Presentation/MaterialParametersFromVerse.md), section 7 |
| A one-shot effect appears twice | `AutoPlay` was left on, and the parent or origin was changed after adding it to the scene | Turn `AutoPlay` off and call `Play()` once after the position is set | [03_UI_Presentation/NiagaraAndCharacterVFX](../03_UI_Presentation/NiagaraAndCharacterVFX.md), section 10 |

### Joining, leaving and respawning

| Symptom | Likely cause | First fix to try | Details |
|---|---|---|---|
| The join code does not run for some players | There is a wait such as `Sleep` between handling `GetPlayers()` and subscribing to `PlayerAddedEvent` | Put both in the same synchronous block, and skip players already registered | [04_Gameplay_Platform/PlayerJoinAndRoundLifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md), section 2 |
| A player who joined gets no background music or HUD | It was done only once, before the character existed | Apply it again after the first spawn | [04_Gameplay_Platform/PlayerJoinAndRoundLifecycle](../04_Gameplay_Platform/PlayerJoinAndRoundLifecycle.md), section 7 |
| Things you attached are gone after a respawn | The character entity was replaced with another one (v44.10) | Attach them to the current entity again after each respawn | [02_SceneGraphDesign/PlayerEntity](../02_SceneGraphDesign/PlayerEntity.md) |
| An eliminated player who is spectating cannot be brought back with `TeleportTo` | A spectator has no `fort_character` | Use `Agent.Respawn` | [04_Gameplay_Platform/EliminationRespawnAndEndCondition](../04_Gameplay_Platform/EliminationRespawnAndEndCondition.md), section 4 |
| The game is over right after it starts | A class change or `Respawn` arrives as an elimination notice | Mark it on the side that causes the respawn, and count only unmarked notices as eliminations | [04_Gameplay_Platform/EliminationRespawnAndEndCondition](../04_Gameplay_Platform/EliminationRespawnAndEndCondition.md), section 8 |
| The code does not run for test players only | They cannot be cast to `player` and are not in `GetPlayers()` | Get them with `GetParticipants()` and receive them as `agent` | [04_Gameplay_Platform/PlayerStateAndZoneMembership](../04_Gameplay_Platform/PlayerStateAndZoneMembership.md), section 6 |

### Items and devices

| Symptom | Likely cause | First fix to try | Details |
|---|---|---|---|
| Items you gave disappear when the round starts | They were given before the inventory reset at round start | Give them in the function passed to `SubscribeRoundStarted` | [04_Gameplay_Platform/ItemsInventoryAndClassSetup](../04_Gameplay_Platform/ItemsInventoryAndClassSetup.md), section 14 |
| A device does not respond to calls from Verse | It is called right as the game starts (in a component's `OnBeginSimulation` or at the top of `OnSimulate`), before the device is ready | Call it inside the function you pass to `SubscribeRoundStarted` | [04_Gameplay_Platform/DeviceReferenceAndLookup](../04_Gameplay_Platform/DeviceReferenceAndLookup.md), section 0 |
| A device setting written by a script or MCP has no effect | The value is there, but the matching `_Override` is false | Write it with `SetClassicDeviceOption`, and check `_Override` as well | [04_Gameplay_Platform/ClassicDeviceSettingsAndOverride](../04_Gameplay_Platform/ClassicDeviceSettingsAndOverride.md), section 1 |
| A trigger meant only for signals fires by itself | Options such as "Triggered by Player" are on by default, so it also reacts to people stepping on it | Turn off all three: triggering by player, by vehicle and by water | [04_Gameplay_Platform/ClassicDeviceSettingsAndOverride](../04_Gameplay_Platform/ClassicDeviceSettingsAndOverride.md), section 5 |

### Sessions and saves

| Symptom | Likely cause | First fix to try | Details |
|---|---|---|---|
| The build passes, but the session does not start | A required `@editable` has no value. A field that looks like 0 may also be unset | Set the value. If you want 0, enter another value first and then set it back to 0 | [04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md), section 1.1 |
| The build passes, but the session does not start | A disallowed input action or class is referenced (Disallowed reference) | Find the place with `LogValkyrieValidation: Error` in the log, and remove the reference | [04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md), section 1 |
| A changed asset does not show up in the session | Only Verse was pushed | Run Push Changes including assets | [04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md), section 4 |
| After saving, all Verse components on entities are gone | The level was saved while the build was failing | Save only after the build passes. Restore what was lost from Autosaves | [05_Tooling_AIWorkflow/VerseBuildAndSaveSafety](../05_Tooling_AIWorkflow/VerseBuildAndSaveSafety.md), section 1 |
| After rejoining, the inventory is empty | A periodic save overwrote it with the empty state before the restore after joining had finished | Hold periodic saves until the restore is done | [Reading, writing and changing the schema of save data](SaveDataPatterns.md), section 6 |
| Writing the save of a player who left gives an error | A save cannot be written after the player has left | Check `Player.IsActive[]` at the top of the save entry point | [Reading, writing and changing the schema of save data](SaveDataPatterns.md), section 1 |
| After an update, existing saves cannot be read | A field of the saved class was removed or renamed after publishing. From v44.10, a failed load also makes joining fail | After publishing, do not remove fields; only add fields with defaults | [Reading, writing and changing the schema of save data](SaveDataPatterns.md), section 5 |

## Anti-patterns
- Assuming it must work because the build has 0 errors. The build does not find missing placement, tags or settings.
- Printing only on failure. Also print the steps that succeed, so you can see where the code stopped.

## Related
- [Compile error numbers and workarounds](CompileErrorCodes.md)
- [Rollback in failure contexts](FailableRollback.md)
- [Semantics of event and task](EventAndTaskSemantics.md)
- [Gotchas in the behaviour of APIs called from Verse](ApiBehaviorGotchas.md)
- [04_Gameplay_Platform/PlaytestVerificationAndLogging](../04_Gameplay_Platform/PlaytestVerificationAndLogging.md)
- [04_Gameplay_Platform/SessionValidationErrors](../04_Gameplay_Platform/SessionValidationErrors.md)
- [05_Tooling_AIWorkflow/ErrorLogIndex](../05_Tooling_AIWorkflow/ErrorLogIndex.md)
