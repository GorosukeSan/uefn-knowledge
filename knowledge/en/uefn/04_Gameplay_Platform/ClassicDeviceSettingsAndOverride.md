# Classic device and class designer settings (values and _Override, write side effects)

> Summary: Causes and read-back / workaround procedures for when a classic device or class designer setting "was written but has no effect", "reads as empty", or "changed another field when written". Use it before and after writing settings via MCP or Python, and when you suspect a device setting that is on by default.
> Applies to: UEFN v44.10 | Confidence: Mostly Partially verified; only the two routes (saved data and MCP) in section 1 are Verified. Each section carries its own marker. Only sections 8 and 9 were seen on v44.10; sections 1-7 are up to v43.12

## Problem / Background
- Many setting fields on classic devices come as two parts: the value itself and a separate bool (`<name>_Override`). If `_Override` stays false, the device keeps working with the default even though a value was written.
- Writing only the value with Python's `set_editor_property` leaves no `_Override`, so the field looks set but has no effect.
- Tools that write device settings may reject some fields with "allowed values are empty", or change fields other than the one written.
- A setting that is "on by default for the device" affects unintended targets just by placing the device in the level.
- Tool names change between versions (in v44.00 `DeviceToolset` was replaced by `CreativeDeviceTools.CreativeDeviceSubsystem` and others; [ApiVersionMigration](ApiVersionMigration.md)). The procedures on this page use the v43.x names.

## Solution

### 1. Write through the dedicated route and set `_Override` along with the value
- Use `DeviceToolset.SetClassicDeviceOption` to write values (the tool description also says it writes with `_Override` set). Writing only the value with `set_editor_property` is not applied. Verified (v43.00; saved data and MCP, two routes).
- We guessed that a state of "value present but `_Override` false" is a trace of an earlier Python write of the value only. Unverified.
- Make "check `_Override` before and after setting, then save" a checklist item.

### 2. Read back with `ListClassicDeviceOptions` (some fields cannot be read with `GetProperties`)
- `ListClassicDeviceOptions` returns fields whose `_Override` is false as "empty". A field with a value can look empty, so compare against saved data (T3D export, etc.) to detect the mismatch.
- Reading a field such as `bAllowItemDrop_Override` directly with `ObjectToolset.GetProperties` fails with "cannot be read". With `ListClassicDeviceOptions` you can see both the value and the override state ("do not override" → "yes"). Partially verified (v43.12).
- Fields that reference assets may show an empty label even though the content is fine.
- Do not trust setting values written in past records; read the current value from the level. There was a case where the record said off and the code assumed so, but the actual level had it on (the elimination notification setting. Partially verified (v43.00)).
- An external actor becomes locked by your own account the moment you write it via MCP. "LOCKED by <yourself>" after saving is normal; tell it apart from someone else's lock.

### 3. A write can change other fields as a side effect
- Writing the on-start setting of a zero-gravity-type zone changed the gravity override value from -500000000 by a factor of 100. Partially verified (v43.12).
- Note all fields before writing, compare all fields right after writing and after saving, and revert unintended changes. Do not guess field names; confirm them with `ListClassicDeviceOptions` (a wrong name such as `ngravityOverride` cannot be read and fails).

### 4. Workarounds for fields `SetClassicDeviceOption` does not accept
| Field | Symptom | Workaround |
|---|---|---|
| "Sequence" of the Cinematic Sequence Device | Rejected as "not in allowed values (Allowed values is empty)". Changing the reference form does not help | Write the reference to `Sequence` with `ObjectToolset.SetProperties`. Other settings (visibility, completion state) can be written with `SetClassicDeviceOption`. Partially verified (v43.00 to v43.12, several times) |
| A field whose dependent setting is disabled (target lock-on, etc.) | Cannot be changed | Change the option it depends on first |
| A new tag class in a device's `InternalTag` | "not valid Class" | Add the class in Verse, build, then specify it |
| A custom SoundWave on an Audio Player | Not an allowed value | See section 7 of [03_UI_Presentation/AudioDevices](../03_UI_Presentation/AudioDevices.md) |
- Setting a freshly duplicated sequence on a device can fail, and in one case switching to writing via `execute_python` worked. A reliable procedure has not been confirmed.

### 5. Suspect settings that are on by default
- **A trigger's "Triggered by Player / by Vehicle / by Water" are on by default**. When a trigger meant to run only on a signal from a sequence (for example, bringing props in and out) was placed on the floor in the middle of the area, a returning player stepped on it and set it off, and things that should have been removed appeared again. For triggers driven only by sequence signals, turn off all three activation options. Unverified (nothing appeared in the log when it fired, so the cause is a guess; no check was done after the fix).
- **Third Person Controls has `AddToPlayersOnStart` on by default** and unintentionally applies to everyone. If you only want it during certain scenes, turn it off.
- When reusing a camera device made for another purpose, recheck for settings specific to the original purpose (such as hide player) ("shared camera-control devices" in [CameraDevicesForPublishing](CameraDevicesForPublishing.md)).

### 6. Things that can only be changed in the class designer or island settings
- **Nameplate distance above other players' heads**: as of v43.12 there is no switching API in Verse (not in `hud_element_identifier` either). It remains even if you hide the standard HUD (it is not a HUD element). It is set in island settings and the class designer, and from the tooltip we judged that the name setting takes effect on the class of the "player being seen". The maximum selectable distance is in 10 m steps. We computed the distance to the neighboring stand from positions read via MCP; 20 m would include the neighbor, so we chose 10 m. Unverified (how it looks in a live session was not checked).
- **Item drop permission (`bAllowItemDrop`)**: it exists in the class designer, but as of v43.12 Verse has no API that decides "can it be dropped" → section 2 of [CustomItemRetentionAndDrop](CustomItemRetentionAndDrop.md).

### 7. Notes on individual devices
- **Shape of grind rails**: the `Spline` visible in the editor is for display; what is sent to the game is the actor's `SplinePoints` (an array of `SplinePoint_Serializable`, relative to the actor; initially a straight line of two points from 0 to 1000 cm). Editing the spline with Python left it straight in a live session. Rewrite `SplinePoints` including point count and tangents (custom tangent = section angle × radius). Partially verified (the change was seen taking effect after the fix).
  - From Verse you can only use `Enable` / `Disable` / `SetRailColor` / `Hide` / `Show` / `StartedGrindingEvent` / `EndedGrindingEvent` (v43.00 to v43.10). There is no command to put a player on the rail, change speed or move sideways. We designed it with more lanes and switching with "jump + left/right".
  - `PlaceDevice` returns an error "cannot read the rail's mesh component" but the actor is still created, so beware of placing it twice. There are also reports of a rail fixed in the editor not being reflected in the session; try "move the rail slightly and put it back". Animation playback can stop while grinding; replay it if it has stopped.
- **map_indicator_device Objective Pulse not appearing**: we implemented a workaround of "it appears if you Activate several times (about 20)" (with a reset of enable → disable → enable). It has the side effect of also showing an icon on the map, so we did not adopt it. Unverified.
- **The Analytics device leaves no log when it sends**: print "sent: <rule> (player number)" on the sending side (such as an effect component) and check it in a test play. Player names are not available, so print the number from `Playspace.GetPlayers()`. The log for the whole reward rule includes every firing including XP, so when you only want to see measurements, print on the analytics effect side. Partially verified (v43.10).
- **Dead event bindings**: bindings whose source device has been deleted, or whose event name is `None`, could not be removed with `RemoveEventBinding`. Bindings are stored in the destination actor's `CachedGameplayEventBindings`, and in memory they appear as `EventSubscriptions` of the destination's function property (such as a trigger). After confirming it contained only what should be removed, we emptied that property to remove them, re-enumerated all devices and confirmed 0 remained. Partially verified (v43.12).

### 8. Reading and writing changes in v44.10 (Partially verified (v44.10 editor / MCP))
- `ListClassicDeviceOptions` returns `defaultValue` and `bIsDefault` (still the default or not) for each option (checked with island settings, cinematic sequence and Audio Player options). Instead of trusting old notes, you can read from the device in the level whether a value is still the default (useful for the "on by default" review of 5 and the read-back of 2).
- A numeric `currentValue` from `ListClassicDeviceOptions` (for example "1.000000") was accepted when passed as is to `SetClassicDeviceOption`.
- Asset references do not round-trip. After setting a cinematic Sequence with `ObjectToolset.SetProperties`, passing its `currentValue` (of the form `/Script/LevelSequence.LevelSequence'…'`) to `SetClassicDeviceOption` is rejected, and the allowed values remain a single empty entry.
- The fields rejected in 4 are not fixed in v44.10. Sequence gives "not an allowed value", and a custom SoundWave for the Audio Player is not among the allowed values even after saving. The workarounds (`{"refPath"}` into `sequence` with `ObjectToolset.SetProperties`, `execute_python`) still work.
- How the "empty while `_Override` is false" behaviour of 2 looks on v44.10 is Unverified.
- User options that a device stores on components now appear in the list as `ComponentClassName.OptionName` (Verified (v44.10): the MCP listing and an island-settings file saved on v43.10). In island settings, items for voice chat spatialization, occlusion and listening angle, test players, visual buddy and dynamic teams appear to be added. They are existing settings that were simply not listed up to v44.00, so do not mistake them for new features when comparing options between versions.
- The user options of the music and cosmetic components on island settings are still not listed on v44.10 (reason Unverified).

### 9. Cautions when placing and reading devices in bulk through MCP (Partially verified (v44.10 editor / MCP; placed classic devices one by one and read them))
- `AddToSceneFromAsset` may return an error while the actor has been placed. Devices whose construction script reads the minigame or GameState (race, checkpoint, vote, grind rail and so on) return an error saying that access for reading the property is not available when placed in the editor, but they are placed and their options can be read. Search again by the label you gave.
- While the editor is doing heavy work (such as autosave), MCP calls are refused with "the Unreal Editor is running a slow task". Wait a little and call again.
- A playset (a group of objects such as a gallery) becomes a `FortPlaysetRoot` when placed, and `ListClassicDeviceOptions` returns "has no use". It is not a device, so exclude it. Some props and containers have zero options.
- If an autosave runs while you are just placing and deleting, the external actor packages of deleted objects remain unsaved as "pending deletion". Check the unsaved list at the end and, if it holds only your own objects, save the level to clean up.

## Anti-patterns
- Writing only the value with Python and calling it "set" without checking `_Override`.
- Reading the "empty" of `ListClassicDeviceOptions` as unset (it may just be `_Override` being false).
- Not noting all fields before writing a setting, and not comparing other fields after writing.
- Relying on setting values from past records without rereading them from the level.
- Placing a trigger meant to be driven only by sequence signals where it can be stepped on with its activation options still on.

## Related
- [CameraDevicesForPublishing](CameraDevicesForPublishing.md)
- [CustomItemRetentionAndDrop](CustomItemRetentionAndDrop.md)
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)
- [ApiVersionMigration](ApiVersionMigration.md)
