# Editor launch parameters and migrating assets between UE and UEFN

> Summary: use the UEFN launch parameters (`-ValkyrieProject` `-ValkyrieMap` `-ABSLOG` `-unattended`) to open a project or map directly, choose the log location and launch from scripts without stopping. Which directions the Migration Tool supports between UE and UEFN and what cannot be moved.
> Applies to: UEFN v44.10 | Confidence: Official docs

## Problem / Background
- Launching UEFN from scripts or automation stops at the project browser or dialogs.
- A UE asset moved into UEFN may arrive but be of a type or size UEFN cannot handle.

## Solution

### 1. Launch parameters (official documentation, checked 2026-12-17)
- Two ways. In the Epic Games Launcher, open Manage on the Unreal Editor for Fortnite tile, enable Launch Options and write arguments in the launch argument field (the standard way). Or run the executable directly; direct launch can cause problems with updates or sign-in, so use it only when needed, for example from scripts.
- Separate arguments with spaces, and quote values containing spaces. Names are case-insensitive.

| Parameter | Effect |
|---|---|
| `-ValkyrieProject=<path>` | Opens the given `.uefnproject` without the project browser |
| `-ValkyrieMap=<map>` | Map to open: a name, or a path from the Content folder when two share a name. Valid only with `-ValkyrieProject=`. If not found, the last opened map opens and a `LogValkyrie` warning is logged |
| `-ABSLOG=<path>` | Writes the log to the given full path instead of `Saved\Logs`. The file name must end in `.log` or `.txt`, otherwise the default location is used |
| `-unattended` | Assumes no one is present: suppresses or auto-answers popups and message boxes so launch does not stall |

- Example: `-unattended -ValkyrieProject="<full path to .uefnproject>" -ValkyrieMap=<map name> -ABSLOG="<folder>\<name>.log"`

### 2. Moving between UE and UEFN with the Migration Tool (official documentation, checked 2026-12-17)
- Steps: right-click a folder or asset in the Content Browser. For a folder (or folders mixed with assets) use **Migrate...**, for assets **Asset Actions > Migrate...**. Choose the destination `Content` folder, check the items in the Asset Report and press OK. You are asked whether to save unsaved items.
- Supported directions: UE → UE (same or newer version), UE → UEFN, UEFN → UEFN (same or newer). **You cannot move from a newer version to an older one** (assets appear in the Content Browser but cannot be opened or edited). Contents of brand IP folders cannot be moved.
- Requirements: the source is a UEFN or UE project from UE 5.1 or later. The destination is the latest Fortnite UEFN, or UE 5.1 or later, and must be the project's `Content` folder.
- The tool **does not validate**; it copies without checking usability at the destination. UEFN cannot handle every UE asset type, and those it can have performance limits (for example 20,000 vertices for a static mesh).
- References (such as a material's textures) move too; check with the Reference Viewer. Unchecking items in the Asset Report can leave broken content (usually fine to uncheck if the destination already has the same).
- Types UEFN does not recognize remain as "unsupported asset type" and may block session testing, so delete them. Run UEFN validation after migrating ([CheckinBlockersAndValidation](CheckinBlockersAndValidation.md)).

## Anti-patterns
- Moving assets made in a newer UEFN into an older project.
- Not validating after migration and finding out just before publishing.
- Giving `-ABSLOG` an extension other than `.log` / `.txt`.
- Launching from a script without `-unattended` and stalling on a dialog.

## Related
- [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md), [AutomationToolSecurity](AutomationToolSecurity.md), [PerformanceMemoryAndProfiling](PerformanceMemoryAndProfiling.md)
- Official documentation (checked 2026-12-17): [Editor launch parameters](https://dev.epicgames.com/documentation/fortnite/editor-launch-parameters-in-fortnite), [Migrating assets](https://dev.epicgames.com/documentation/fortnite/migrating-assets-from-unreal-engine-to-unreal-editor-for-fortnite)
