# Can you publish it? (choosing between Scene Graph cameras and camera devices)

> Summary: A reference for the publishing side only: when you switch the player's camera on an island you will publish, should you use a Scene Graph camera or a camera device? In v44.00 `@experimental` was removed from the Scene Graph camera, so it can be published. `fort_field_of_view_camera_modifier` is still experimental. For how to use the devices see [03_UI_Presentation/CameraDevices](../03_UI_Presentation/CameraDevices.md); for the Scene Graph camera API see [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md).
> Applies to: UEFN v44.00 | Confidence: Publishability rests on the v44.00 digest declarations and release notes. Passing a real publish validation is Unverified

## Problem / Background
- In v44.00 `@experimental` was removed from the whole `camera_component` family, `camera_director_component`, `modifier` / `modifier_stack`, and the part modifiers in `/Fortnite.com/SceneGraphCameras` (attach to entity / boom arm / offset / collision push / set translation / set rotation / panning framing / dolly framing) (digest declarations). The v44.00 release notes say it is a regular feature and islands can be published. Whether a real publish validation passes is Unverified.
- Still not publishable: `fort_field_of_view_camera_modifier` (added in v44.00, `@experimental`). Using it makes saving show "This is an experimental feature. Remove it before publishing." ([SessionValidationErrors](SessionValidationErrors.md)).
- Removed in v44.00: `fort_dampen_rotation_camera_modifier` / `fort_dampen_translation_camera_modifier` (Build-verified (v44.00)), and `FarClippingPlaneDistance` (digest declaration). Since v43.10 `fort_orbit_camera_modifier` / `fort_fixed_point_camera_modifier` have remained `<epic_internal>` (3593).
- Known limitations (v44.00 release notes): even when you use a Scene Graph camera, the character's facing and interaction distance are still based on the Fortnite camera. The director's own `CameraModifiers` do not affect the camera it shows.

## Solution

### 1. Which one to use
| Situation | Use |
|---|---|
| Fine-grained framing in code (put a target at a screen position, over-the-shoulder, wall push-out, change FOV at runtime) | Scene Graph camera ([SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)) |
| Fixed point, Orbit or cinematic that editor settings alone can cover | Camera device ([CameraDevices](../03_UI_Presentation/CameraDevices.md)) |
| An already published island that works with devices | Leave it (do not migrate without a reason) |
| Top-down or side-scrolling view where controls must match the view | Use the Third Person Controls / Side Scroller Controls device alongside either one (a workaround for the facing / interaction distance limitation of the Scene Graph camera; v44.00 release notes) |
- Changing FOV at runtime: with a Scene Graph camera, write `perspective_camera_component.FieldOfView` (radians). `fort_field_of_view_camera_modifier` is experimental, so do not use it on an island you publish. With devices, place devices with different FOVs and swap between them (section 5 of [CameraDevices](../03_UI_Presentation/CameraDevices.md)).
- When a Scene Graph camera and a camera device were used together, the Scene Graph camera took priority (Partially verified (v43.10); section 8 of [CameraDevices](../03_UI_Presentation/CameraDevices.md)).

### 2. Checks before publishing
- Cross-check the `@experimental` declarations (digest) against all your `.verse` files to find any use of experimental features (ignore false hits on your own variables with the same name). In v44.00 the only camera-related one left is the FOV modifier, but find the others, such as Input / Navigation / LootPools, the same way.
- Also check that no experimental component remains on any entity or prefab in the level.

### 3. Restoring camera parts that were set aside in v43.10 to v43.12
- If you set them aside in the usual shape (keep the class, `@editable` and enum; comment out only the parts that touch experimental features; Print "disabled" when selected), you can uncomment them in v44.00. Do not restore lines that used dampen modifiers, Far clipping, or orbit / fixed point; rebuild them with the part modifiers.
- The set-aside procedure at the time (Verified (v43.10; build and MCP read-back)): commenting out the `using` together with its uses, including at the call sites, was the way to fix it. Confine the code that uses the Scene Graph camera to the "mode = Component" branch. For a fixed camera, move the device to the same position, angle and FOV (with the radian conversion) as the original Camera entity, then delete the Camera entity from the prefab and apply it to all instances (deleting individual instances does not work; entities that come from the prefab come back).

### 4. Shared camera-control devices (Third Person Controls etc.) do not count how many times they were applied
Unverified (checked in code and the digest only; not observed in a live session).
- When feature A and feature B used the same single Third Person Controls device, one side's `RemoveFrom` removed the other side's application too. The device does not count applications, and there is no "RemoveFromAll that removes only mine". Create a single owner (a reference counter) that counts acquire, release and force-release per person, and apply and remove everything through it. The same applies when you use Third Person Controls as the workaround for the Scene Graph camera.
- Other mismatches: if a camera device is removed on respawn, you get "recording in first person, screen in third person" → restore the recording on the respawn notification too. A switching camera has no teardown, and a fixed camera remained after stopping midway. For a flight Orbit Camera, only apply and remove a single device, look it up by tag, and if it is not found keep flying with the normal camera (fail-safe).
- A borrowed camera keeps the settings of its original purpose. An Orbit Camera made for another purpose was borrowed with "hide player" still on, and the player disappeared. When reusing one, recheck the settings specific to the original purpose. Third Person Controls has `AddToPlayersOnStart` on by default and unintentionally applies to everyone (section 5 of [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)).

## Anti-patterns
- Using an `@experimental` camera part (as of v44.00, `fort_field_of_view_camera_modifier`) on an island you plan to publish.
- Sticking to the v43 assumption that "Scene Graph cameras cannot be published" and forcing the framing with devices.
- Adding only a Scene Graph camera and leaving the facing and interaction distance mismatch alone (use Third Person Controls / Side Scroller Controls alongside).
- Applying and removing a shared camera device directly from each feature.

## Related
- [03_UI_Presentation/CameraDevices](../03_UI_Presentation/CameraDevices.md)
- [03_UI_Presentation/SceneGraphCamera](../03_UI_Presentation/SceneGraphCamera.md)
- [ApiVersionMigration](ApiVersionMigration.md)
- [ClassicDeviceSettingsAndOverride](ClassicDeviceSettingsAndOverride.md)
