# Editor operation tips (duplicating, launch options, placement, Content Browser)

> Summary: small manual techniques in the UEFN editor: duplicate a whole project, launch a session with DirectX 11, find unusable assets, make placement easier, tidy the session screen, and paint the ground along water and roads.
> Applies to: UEFN v44.00

## Problem / Background
- "Migrating" assets to another project breaks Verse devices and their references. Duplicating a whole project needs another method.
- The date on each item shows when that operation and screen were current.

## Solution

### 1. Duplicate a whole project (around 2025-05)
1. In Edit > Editor Preferences, set "project templates folder" to the folder one level above your project (`Fortnite Projects`).
2. Existing projects appear under My Templates in the new project screen. Pick the source, name it and create.
- Unlike migration, device references tend to survive. Check `@editable` references afterwards.

### 2. Launch with DirectX 11 only for testing (around 2025-03)
- Add `-dx11` to "additional command line arguments" in Editor Preferences and the session's Fortnite starts with DirectX 11. Use it to isolate DirectX 12 crashes right after an update.
- Lumen and Nanite are off, so do not judge looks or performance. Remove the argument afterwards.

### 3. List assets UEFN cannot use (around 2025-04)
- Content Browser Filters > Other Filters > Unsupported. Useful to check imported assets.

### 4. Placement (around 2023-03 to 2024-11)
- Select and press `End` to snap to the floor or surface below.
- Double-clicking an Outliner folder makes it the "current folder"; actors placed afterwards go into it.
- Turn off "register to building grid" on building walls and floors so deleting the base does not break them. Turn it off for decoration.

### 5. Session screen and viewport
- If the session game window is small, set "game window mode" to `Windowed Fullscreen` under Game Client in Edit > Editor Preferences > settings; resolution is there too (around 2023-11).
- To move the viewport with a gamepad, enable the level editor joystick controls in preferences. Turn it off when unused, as it can move the viewport by itself (around 2024-06).
- For demo videos, the "toggle Fortnite HUD visibility" and "change time of day" favorites in the in-session debug menu tidy the screen without placing HUD or time-of-day devices (around 2026-08).

### 6. Show only Scene Graph entities in the Outliner (around 2026-02)
- At that time entities could not be grouped into folders. Create a custom filter (filter left of the search box → custom filter → create new filter) specifying entity, and toggle it.

### 7. Paint landscape ground along water and roads (around 2024-11)
- Placing a river or ocean on a landscape paints the ground below automatically.
- Roads: in landscape mode Manage, add `Landscape Edit Layer Splines` with the layer "+" button. With the Splines layer selected in the list, select spline segments and enter a paint layer name (such as `Layer4`) in the `Landscape Deformation` layer name.

## Anti-patterns
- Judging looks or performance with `-dx11` left on.

## Related
- [Editor launch parameters and migrating assets between UE and UEFN](EditorLaunchAndMigration.md), [Why a check-in stops](CheckinBlockersAndValidation.md)
