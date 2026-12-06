# Procedure to remove experimental / deprecated APIs from code and the level

> Summary: How to remove APIs that became experimental or epic_internal without breaking components that are already placed. Match the digest's `@experimental` mechanically, keep the class and `@editable` and comment out only the body, delete prefab-derived entities from the prefab itself, and back up the asset side outside Content because a code rollback does not cover it.
> Applies to: UEFN v43.12 | Confidence: Partially verified

## Problem / Background
- Experimental features block publishing (a Scene Graph camera in a production path prevents publishing). In v43.10, the Scene Graph camera's `fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier` became `epic_internal` (3593), and the argument of `AddModifier` changed to a single `modifier(camera_state)` (3509).
- If you delete the class body, components placed in the level drop out of the placement on save (item 1 of [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)).

## Solution

### 1. Find usages mechanically from the digest
- Extract the `@experimental` declarations from the latest API list (the digest) and match them against all `.verse` files. Exclude false hits on your own variables with the same name.
- A name that is not in the digest is read as the nearest real name (example: the requested "fixed-point camera device" is `gameplay_camera_fixed_point_device` / `gameplay_camera_orbit_device` in the digest). Write the reinterpretation in the record.

### 2. Do not delete classes, `@editable` fields or enums; comment out only the body
- Comment out only the part that calls the API, and report "disabled" with `Print` when it stops being used. Add a marker so you can restore it later with grep.
- The reason to keep classes, fields and enums is that the placements in the level do not come off. The same applies when broken references might make validation fail.
- Delete the class later only in a separate task in which you confirmed in the level that nothing of it exists. The confirmation is "0 matching components in all entities and all prefabs of the level" (MCP `FindEntities` / `GetComponents` plus counting classes with editor Python).
- Commenting out the using side together with its `using` is the fix that covers the caller too. If you confine the logic that uses the experimental feature to a single branch, the default side keeps working undamaged.

### 3. MCP cannot operate on classes of a feature that is turned off
- When experimental is turned off, `RemoveComponent` on the matching class is rejected with `excluded by the project's class filter`. Remove it with editor Python, reflect it into the level placement with `ApplyPrefabEdits`, and save the package.
- Turning off `pythonExperimental` stops the MCP Python itself. Leave it on.
- After changing the experimental flag in the settings file (`.uefnproject`), items may seem to disappear. Confirm separately that the build succeeds in the off state (the first build before the flag change is not a verification of the off state).

### 4. Delete prefab-derived entities from the prefab itself
- When Camera entities placed in the level come from a prefab, deleting them individually brings them back. Delete from the prefab itself and reflect it into the placements. Before saving: confirm locks → confirm the build → save only the target packages → read back.
- For a fixed-point camera, move the device to the same position, angle and FOV (including radian conversion) as the original Camera entity, and then remove the Camera entity.

### 5. Changes on the asset side do not come back with a code rollback
- Even on the premise of "roll back and restore later", changes to assets such as prefabs and external actors do not come back with a Verse rollback. Save the original files, keeping the folder structure, under `_Backup/<name>/` (**outside Content**; not part of packaging) and attach a `files.txt`. Align both the code rollback and the asset restoration.
- A rollback erases every change "from the chosen point onward". Unrelated fixes added after the removal (a save-variable fix, a key assignment) are erased with it. If there are fixes you want to keep, use a method that restores only the marked places without rolling back.
- For large deletions (an alternative implementation of flight, many packages related to Orbit), move them to `backup/<name_date>` before deleting. If the policy is reversed, set the old version aside too and append a "restored" entry to the change history.

### 6. Related checks
- A reused part inherits settings specific to its original use, so re-check those settings when you reuse it.
- A `weak_map(player, …)` directly under a module becomes persistent data (found as a side effect of the experimental removal work; detect it before publishing).

## Anti-patterns
- Deleting classes and `@editable` fields that can no longer be used all at once.
- Putting the experimental removal and unrelated fixes into the same rollback range.
- Assuming "rolling back the code brings everything back" without backing up asset changes.

## Related
- [AiSafeChangeAndDeletion](AiSafeChangeAndDeletion.md) (general principles for migration and deletion)
- [McpToolBehaviorQuirksV43](McpToolBehaviorQuirksV43.md) (class filter)
- [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md) (the 43.10 camera API change itself)
