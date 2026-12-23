# CommonUI: gamepad-friendly screen flow and input routing (UE6)

> Summary: CommonUI manages input, focus and back actions through a hierarchy of "activatable widgets". Without `CommonGameViewportClient` an error is logged on every PIE. Activatable widgets are inactive by default, and `FUIInputConfig` defaults to UI only (Menu).
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

Items marked "Checked in the editor" were verified in the editor and PIE.

## What it does

- Activatable widget (`UCommonActivatableWidget`): the unit for a screen or popup; only the activated ones receive input
- Stacks and queues: stack screens, or show them one at a time
- Input router: delivers back and shortcut actions to the screen currently in front
- Detects the input type (keyboard and mouse / gamepad / touch) and swaps icons
- Buttons and styles, and an action bar listing the available actions

The plugin is released but disabled by default (it depends on EnhancedInput). The SlateDebugger plugin, enabled by default, depends on it, so it may be loaded even if you did not enable it (Checked in the editor).

## How to use it

### Minimum setup

1. Enable CommonUI.
2. Set the Game Viewport Client Class in Project Settings to `CommonGameViewportClient` (or a subclass).
3. In Common Input Settings, set `InputData` to a `UCommonUIInputData` subclass (confirm and back actions) and give `PlatformInput` the `ControllerData` with key icons.
4. To drive it with Enhanced Input, set `bEnableEnhancedInputSupport` to true and restart.
5. Put a `UCommonActivatableWidgetStack` in a HUD root activatable widget (`bAutoActivate` true) and push screens into it.

### Open a menu and restore on close (C++)

Example of the calling side (Unverified).

```cpp
TOptional<FUIInputConfig> UPauseMenu::GetDesiredInputConfig() const
{
    return FUIInputConfig(ECommonInputMode::Menu, EMouseCaptureMode::NoCapture);
}

UWidget* UPauseMenu::NativeGetDesiredFocusTarget() const
{
    return ResumeButton;
}

// Opening side
MenuStack->AddWidget<UPauseMenu>(PauseMenuClass);
```

With `bIsBackHandler` true, the back action deactivates the menu, which leaves the stack and restores the previous input config.

### Common settings

| Item | Default | Use |
|---|---|---|
| `bAutoActivate` | false | Activate on construction |
| `bIsBackHandler` | false | Receive the back action |
| `bIsModal` | false | A modal that blocks the parent |
| `bAutoRestoreFocus` | false | Restore previous focus on return |
| `InputMapping` | none | Add an EI IMC only while active (when EI support is on) |

To show screen-specific actions in an action bar, register them with `RegisterUIActionBinding` and place a `UCommonBoundActionBar`. Only registrations on the activated branch are shown.

### Switching the display by input type

Use `GetCurrentInputType` and `OnInputMethodChanged` of `UCommonInputSubsystem`. Rapid switching is throttled (by default more than 30 switches in 3 seconds triggers a 1 second cooldown).

### Debugging tools

Enabling the Experimental CommonUIToolset (editor only) lets you read the activation tree, focus and active bindings during PIE over MCP and record events. It can also draw outlines on screen. In the console use `CommonUI.DumpActivatableTree` and `CommonUI.DumpInputConfig`.

## How it works

- The router takes the frontmost activatable widget in the viewport as the root. Non-persistent actions (`bIsPersistent` false) respond only if they are on the path from the root to the deepest activated widget.
- A screen that returns a value from `GetDesiredInputConfig` applies that input mode while active; one that does not leaves the input mode unchanged (the latter was checked in the editor).
- A widget placed in screen space on a widget component can also become the root of the activation tree (Checked in the editor).
- When the top of a stack deactivates it is removed automatically and the one below activates.
- How buttons treat the Accept key is set by `CommonButtonAcceptKeyHandling`. The C++ default is `Ignore` (Checked in the editor), while a project newly created from the Blank template gets `TriggerClick` written into its config (Source-read). Migrated projects may behave differently.

## Pitfalls

- If the viewport client is not set, an error saying CommonGameViewportClient is not used appears on every PIE (Checked in the editor). In that state UI input is not routed correctly, and silencing the error with CVar `CommonUI.Debug.CheckGameViewportClientValid=0` does not fix it (Source-read).
- Adding a widget to the viewport does not activate it. Call `ActivateWidget` or push it onto a stack (Checked in the editor).
- In `Menu` mode game input is blocked. If controls stop responding, suspect the input config.
- Calling `DeactivateWidget` just to hide something temporarily removes it from the stack.
- `bIsModal` on a child blocks every action of the parent.
- Without `GetDesiredFocusTarget` nothing is selected on a gamepad.
- Many settings classes cannot be read from Python (Checked in the editor).

## Related

- [EnhancedInput](EnhancedInput.md)
- [MVVM](MVVM.md)
