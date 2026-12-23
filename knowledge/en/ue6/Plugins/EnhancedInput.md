# EnhancedInput: triggers, priority and input injection (UE6)

> Summary: Still the standard input system in UE6. `Triggered` fires every tick, releasing a hold early gives `Canceled` rather than `Completed`, and a larger priority number wins. The Combo trigger was deprecated in 5.8.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were verified by feeding input in PIE and counting events and reading values.

## What it does

- InputAction: a logical action such as "Jump". Value type bool / float / Vector2D / Vector
- InputMappingContext (IMC): a bundle of key-to-action mappings, added and removed with a priority
- Trigger: when the action counts as fired (on press, hold, tap and so on)
- Modifier: processing of the value (dead zone, negate, axis swizzle and so on)

The plugin is released and enabled by default.

## How to use it

### Adding an IMC and binding (C++)

Example of the calling side (Unverified).

```cpp
// In the PlayerController. IMC_Game / IA_Jump are asset reference properties
if (auto* Input = ULocalPlayer::GetSubsystem<UEnhancedInputLocalPlayerSubsystem>(GetLocalPlayer()))
{
    Input->AddMappingContext(IMC_Game, /*Priority=*/0);
}

// Inside SetupInputComponent
auto* Component = CastChecked<UEnhancedInputComponent>(InputComponent);
Component->BindAction(IA_Jump, ETriggerEvent::Started,   this, &AMyController::StartJump);
Component->BindAction(IA_Jump, ETriggerEvent::Completed, this, &AMyController::StopJump);
```

### What the events mean

| ETriggerEvent | When it fires |
|---|---|
| Started | Evaluation began |
| Ongoing | Still evaluating (for example before the hold threshold) |
| Triggered | Fired. **Every tick while it stays fired** |
| Completed | The fired state ended |
| Canceled | Interrupted before firing |

Holding a trigger-less key for 0.5 s at 30 FPS gave about 16 Triggered events and one each of Started and Completed (Checked in the editor).

### Common setups

| Goal | Setup |
|---|---|
| Once on press | `Pressed` trigger, or the `Started` event |
| Hold to charge | `Hold` (`bIsOneShot` true). Complete on `Triggered`, abort on `Canceled` |
| Short and long press on one key | Two actions, one with `Tap`, one with `Hold` |
| Double tap | `Repeated Tap` |
| Shift + key | A Shift action, and `Chorded Action` on the main one |
| WASD as one 2D value | Swizzle on W, Swizzle and Negate on S, Negate on A |

Hold check (threshold 0.5 s, Checked in the editor): releasing at 0.2 s gave Started 1 and Canceled 1. At 0.8 s, Triggered fired every tick after the threshold and releasing gave one Completed.

If W and S pressed together should cancel out, set the action's `AccumulationBehavior` to `Cumulative` (the default takes the larger absolute value).

### Feeding input for tests and automation

- Console: `Input.+action IA_Move X=0 Y=1`, `Input.-action IA_Move`, `Input.+key SpaceBar`, `Input.-key SpaceBar`. Write 2D values as `X= Y=`. `0 1` is read as false and does not fire (Checked in the editor).
- The console uses the first PlayerController, so run it in the PIE world. The MCP `ConsoleToolset.RunConsoleCommand` runs in the editor world and has no effect (Checked in the editor).
- C++: `InjectInputForAction` (one frame), `StartContinuousInputInjectionForAction` and `Stop...` (continuous).
- MCP: with the Experimental InputToolset enabled, `ApplyInput` presses an action or key for a given number of seconds. It works only while PIE or standalone is running. For hold triggers make the duration at least the threshold (Checked in the editor).
- Python `inject_input_for_action` does not fire because the value cannot be constructed (Checked in the editor).

## How it works

- In `AddMappingContext`, a **larger `Priority` wins**. With `bConsumeInput` (default true) on the higher action, the lower mapping of the same key is not processed (Checked in the editor).
- A newly added IMC takes effect from the next frame (`bForceImmediately` applies it at once).
- Modifiers apply in the order mapping side, then action side.
- A value injected straight into an action does not pass through the mapping-side modifiers (action-side triggers still apply; Checked in the editor).
- For remapping, give the action `PlayerMappableKeySettings` (a unique `Name`), register the IMC with `UEnhancedInputUserSettings`, call `MapPlayerKey`, then `SaveSettings`.
- `showdebug enhancedinput` shows the state on screen.

### Deprecations in UE6

| Version | Item | Replacement |
|---|---|---|
| 5.7 | `UInputMappingContext::Mappings` | `DefaultKeyMappings` |
| 5.8 | The Combo trigger set | Combine triggers or manage state in gameplay code |
| 5.9 | `bShouldBeIgnored` | `AddIgnoredKey` / `IsKeyIgnored` |
| 6.0 | `InitalizeUserSettings` (misspelled) | `InitializeUserSettings` |

## Pitfalls

- If you only listen for `Completed`, you miss holds released early.
- Right after adding an IMC, keys already held down are ignored until released (bool actions; `bIgnoreAllPressedKeysUntilRelease` defaults to true).
- Putting `Scalar` or `Scale By Delta Time` on a bool action raises an ensure.
- Set `bTriggerWhenPaused` to true on actions that must respond while paused.
- Hold time ignores slow motion by default (`bAffectedByTimeDilation` is false).
- The `DefaultMappingContexts` setting is meant for game content; add IMCs from plugins in code.

## Related

- [CommonUI](CommonUI.md)
- [GameplayAbilities](GameplayAbilities.md)
- [Cadence](Cadence.md)
