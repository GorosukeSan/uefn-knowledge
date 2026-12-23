# Camera Direction with Camera Devices (Fixed Point, Orbit, Third Person Controls)

> Summary: Choosing between and avoiding the traps of camera devices when switching a player's camera (preview, fixed viewpoint, conversation, show). Attach in the order "`RemoveFrom` the old one → teleport → `AddTo` the new one". A fixed-point camera pulls the body to face the camera direction, so fix the facing with Third Person Controls. As of v44.00, the FOV of a camera device cannot be changed from Verse at runtime (Scene Graph cameras are different; see 7 in SceneGraphCamera), so swap between devices with different FOVs. A shared camera-control device does not count how many times it was attached.
> Applies to: UEFN v44.00 | Confidence: Partially verified (live-session / build records; versions are noted per item)

## Problem / Background
- In v44.00, Scene Graph cameras (the `camera_component` set and part modifiers) became official and can be used in published islands (digest declarations and the v44.00 release notes; actual verification in a published island is unconfirmed). Camera devices went from a "required substitute" to "one option". For how to choose, see [04_Gameplay_Platform/CameraDevicesForPublishing](../04_Gameplay_Platform/CameraDevicesForPublishing.md); for the Scene Graph camera API, see [SceneGraphCamera](SceneGraphCamera.md).
- The device version lets Verse change few items (FOV, rotation center and so on), but it can be built from editor settings alone, and existing islands that already work can keep using it.
- Third Person Controls / Side Scroller Controls devices are also a workaround for the limitation that "character facing and interact distance stay relative to the Fortnite camera" when using a Scene Graph camera (v44.00 release notes; [SceneGraphCamera](SceneGraphCamera.md)).

## Solution

### 1. Keep the Scene Graph and device versions switchable with an enum
- Holding the devices (`gameplay_camera_fixed_point_device` / `gameplay_camera_orbit_device` / `cinematic_sequence_device`) and the Scene Graph version behind a switch such as `camera_mode := enum{Device, Component}` lets you fall back when one side has a problem. In v44.00 the Component side can be published too.
- `gameplay_camera_device` is abstract and cannot be an `@editable` type. Provide an `@editable` per concrete type (fixed point, Orbit and so on).
- When moving to the Component side in v44.00, first check that you do not use the dampen modifier and Far clipping that were removed in v44.00, nor `fort_field_of_view_camera_modifier`, which stayed experimental ([SceneGraphCamera](SceneGraphCamera.md)).

### 2. Order of attaching and detaching
- When switching cameras: "`RemoveFrom` the old camera → teleport the player to the standing position → `AddTo` the new camera".
- **Always teleport before attaching the camera.** Otherwise the camera appears to chase from the old position.
- Put camera release in one place in the shutdown path (so a mid-game leave or round end does not leave one behind).
- To attach to late joiners as well, attach on `PlayerAddedEvent`.

### Sample that keeps the order (also attaches to late joiners)
(type-checked, v44.00)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Characters }
using { /Fortnite.com/Playspaces }
using { /Verse.org/Simulation }

# Where it lives: a device placed once in the level. Moves a player to a fixed-viewpoint position when they enter the zone.
camera_spot_device<public> := class(creative_device):
    @editable
    Zone:mutator_zone_device = mutator_zone_device{}
    @editable
    StandPoint:creative_prop = creative_prop{}
    @editable
    DefaultCamera:gameplay_camera_fixed_point_device = gameplay_camera_fixed_point_device{}
    @editable
    SpotCamera:gameplay_camera_fixed_point_device = gameplay_camera_fixed_point_device{}

    OnBegin<override>()<suspends>:void =
        Playspace := GetPlayspace()
        EnterSubscription := Zone.AgentEntersEvent.Subscribe(OnEntered)
        ExitSubscription := Zone.AgentExitsEvent.Subscribe(OnExited)
        JoinSubscription := Playspace.PlayerAddedEvent().Subscribe(OnPlayerAdded)
        defer:
            EnterSubscription.Cancel()
            ExitSubscription.Cancel()
            JoinSubscription.Cancel()
        # Players already in the island, and players who join later.
        for (Player : Playspace.GetPlayers()):
            DefaultCamera.AddTo(Player)
        Sleep(Inf)

    OnPlayerAdded(Player:player):void =
        DefaultCamera.AddTo(Player)

    OnEntered(Agent:agent):void =
        if (Player := player[Agent]):
            SwitchCamera(Player, DefaultCamera, SpotCamera, true)

    OnExited(Agent:agent):void =
        if (Player := player[Agent]):
            SwitchCamera(Player, SpotCamera, DefaultCamera, false)

    # Order: RemoveFrom the old camera -> teleport -> AddTo the new camera.
    SwitchCamera(Player:player, Old:gameplay_camera_fixed_point_device, New:gameplay_camera_fixed_point_device, MoveToStand:logic):void =
        Old.RemoveFrom(Player)
        if (MoveToStand?, Character := Player.GetFortCharacter[]):
            Transform := StandPoint.GetTransform()
            if (Character.TeleportTo[Transform.Translation, Transform.Rotation]) {}
        New.AddTo(Player)
```
This is the shape for switching on zone enter/exit. Teleport only on entering, and only swap cameras on leaving (separated by `MoveToStand`).

### 3. A fixed-point camera pulls the body toward the camera direction: fix the facing with Third Person Controls
- With a fixed-point camera attached, the character faces the same direction as the camera, so you get the back of the character when you wanted the front.
- `AddTo` a `gameplay_controls_third_person_device` at the same time, and set the body direction with `facingDirection = Fixed` and `fixedFacingAngle`. Attach and detach as the player enters and leaves the area.
- Set a newly placed Third Person Controls to `addToPlayersOnStart = false`. If another system searches with a shared tag, do not give it that tag (it would be picked up unintentionally).
- Alternatives: place the camera on the opposite side with yaw + 180, or shoot with the CineCamera of a Cinematic Sequence ([CinematicSequenceDevice](CinematicSequenceDevice.md); it returns to the normal camera after the last frame, so extend the last cut).
- Re-placing the front camera every frame stutters at the server sync interval. Re-place it only when it exceeds a threshold (for example 30 cm of movement / 10 degrees of rotation).
- Disputed: the fixed-point camera's `fieldOfView` looked like "the horizontal angle at 16:9, keeping the vertical range when the aspect ratio changes" (an estimate back-calculated from a 21:9 screenshot). This does not match descriptions that call it a vertical field of view. Supporting hint: the digest describes `perspective_camera_component.FieldOfView` as "horizontal angle at a 16:9 reference, widening with Hor+ on ultra-wide" (not a description of the device).

### 4. The Orbit camera "orbits around the player"
- The Verse API of `gameplay_camera_orbit_device` is only the `AddTo` / `RemoveFrom` family. There is no Verse API to make an entity the rotation center (as of v44.00).
- To center on another actor, use the device's actor setting `focusTargetOverride` (it is an actor property, not a Verse `@editable`, so MCP `ObjectTools.set_properties` can write it).
- If one device is shared by several locations, only the position that was synced last remains. Place **one device per location**.

### 5. The FOV of a camera device cannot be changed from Verse at runtime (as of v44.00; for Scene Graph cameras see 7 in [SceneGraphCamera](SceneGraphCamera.md)): line up devices with different FOVs and swap
- Example: line up several devices whose FOV differs in steps and, on input, `Old.RemoveFrom(Player)` → `New.AddTo(Player)`.
- Keep test features with `@editable Enabled:logic = false` as the default.

```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

# Where it lives: a device placed once in the level. Swaps the camera of the player who pressed the button
camera_switch_device<public> := class(creative_device):
    @editable
    Button:button_device = button_device{}
    @editable
    NarrowCamera:gameplay_camera_orbit_device = gameplay_camera_orbit_device{}
    @editable
    WideCamera:gameplay_camera_orbit_device = gameplay_camera_orbit_device{}

    OnBegin<override>()<suspends>:void =
        PressSubscription := Button.InteractedWithEvent.Subscribe(OnPressed)
        defer:
            PressSubscription.Cancel()
        Sleep(Inf)

    OnPressed(Agent:agent):void =
        if (Player := player[Agent]):
            SwitchCamera(Player, NarrowCamera, WideCamera)

    SwitchCamera(Player:player, Old:gameplay_camera_orbit_device, New:gameplay_camera_orbit_device):void =
        Old.RemoveFrom(Player)
        New.AddTo(Player)
```
(type-checked, v44.00)

### 6. Orbit device details (v43.10)
- **`FocusTargetOverride` accepts actors only** (a Scene Graph entity cannot be specified as of v43.10; Partially verified (v43.10, editor)). Even with the device itself as the focus target and the device moved every frame, the view stayed where it started (Partially verified (v43.10, live session)). Moving a character that was frozen with stasis and hidden, every frame, did follow, but it was jerky. Unverified: placing a target prop, moving it every frame, and turning off the boom's collision (a community report says that with boom collision on, the camera is pulled toward the player).
- **When the horizontal clamp (`ClampHorizontalMode`) is DeviceRelative, the ± range is centered on the device's own yaw.** If the focus target is in the 180° direction while the device faces 0°, the camera is pushed back the other way instead of facing the target. Compute the needed yaw from the target and device positions and match the actor's rotation. With PlayerRelative the facing does not matter (Unverified: the setting values and rotation were checked through MCP; how it looks was not checked in a live session).
- **With "Delete on elimination" set to True, only the camera comes off on respawn.** The code still believes it attached and does not re-attach, so set it to False for cameras whose attach/detach is managed in code (Unverified: that it was True and the change to False and save were confirmed through MCP (v43.10); the path that detaches is from reading the code, and how it looks after the change was not checked).
- When pooling and lending devices, check on return that "the current borrower is me". After all were returned at round end, the original person getting off could remove the camera of someone else who had re-borrowed the same slot (Unverified: only checked as far as the build. Only that it compiles was confirmed; it was not run. v43.10).

### 7. Make an Orbit device follow a prop (vehicle, drone) (Partially verified (v43.10, live session))
- The Verse API is only `AddTo(agent)` / `RemoveFrom`, and the followed target is the actor setting "Focus Target Override" (one). To follow a different prop per player, place a pair of "one placed prop + one camera" per player.
- Even with a prop in the override, it does not look at the prop if "look at focus target on start" is off. With it on, it followed.
- Functions such as `FocusOnTarget` are only for the device's event wiring (editor) and cannot be called from Verse (as of v44.00).
- Example setup: attach a fixed camera (priority 0) to everyone and layer an Orbit (priority 10) only during play.
- Setting the boom collision type to "transparent" made **even ground with collision between the camera and the character translucent**. It was solved by making the boom collision thickness (CollisionSize) large enough (changed in the editor). Another option is to set only the ground props' Camera channel to Ignore. Device settings can be read with MCP `CreativeDeviceTools.CreativeDeviceSubsystem.ListClassicDeviceOptions` (`DeviceToolset.ListClassicDeviceOptions` in v43.x); values are labels in the editor's display language.

### 8. A base camera attached to everyone overrides other cameras (Partially verified (v43.10; from logs in a live session))
- A mechanism that attached a FOV-fixed base camera (lowest priority) to everyone covered the fixed cameras (preview, fixed viewpoint). When adding a scene-specific over-the-shoulder camera, decide: (1) provide an API that temporarily detaches the base camera (per-person `SuspendFor` / `ResumeFor`); (2) a priority order such as "base camera < over-the-shoulder < zoomed-in"; (3) after detaching you get the standard bare-hands camera (character centered, far), so a separate over-the-shoulder camera is needed. When a Scene Graph camera and a camera device are used together, the Scene Graph camera takes priority.
- When a camera does not behave as expected in a live session, first check "is a FOV-fixed base camera overriding it?" and "the priority agreement".

### 9. A shared camera-control device does not count attachments: build an owner that keeps a per-player reference count (Unverified: not confirmed in a live session)
- Two features used the same single Third Person Controls, and one side's `RemoveFrom` removed the other side's attachment. The device does not count attachments, and as of v44.00 there is no way to remove only your own share while keeping other features' (`RemoveFromAll` removes everyone's; digest declaration). Build an owner that counts Acquire / Release / ForceRelease per person, and have every System attach and detach through it (same shape as the reference count in [MenuInputMapping](MenuInputMapping.md)).
- Other mismatches: when a respawn detaches the camera device, you get "recording is first-person, screen is third-person"; restore the recording on a respawn notification (such as your own event). A switching camera control without shutdown handling leaves a fixed camera behind after an early stop. For a dedicated Orbit Camera, only attach and detach one device, search for it by tag, and if not found keep the normal camera (fail-safe).

### 10. A borrowed camera inherits the settings of its original purpose (Partially verified (v43.10, live session))
- An Orbit Camera built for an old approach still had "hide player" (`HidePlayerCharacter`) on when borrowed for another approach, so the player disappeared. When reusing, re-check the settings meant only for the original purpose (in the end the camera was deleted and the standard third-person camera was restored).

### 11. Jerky follow cameras / follow animations can come from the delivery stage to clients even if the server is fine (Unverified: cause not identified)
- A jerky follow camera can come from the delivery stage to clients even when the server side is normal (the cause has not been identified). `animation_controller` (keyframes) is for `creative_prop` only and cannot be used on other objects. "The server calls TeleportTo every frame" has no record of being smooth.
- For following, a platform-side mechanism (such as grind rails) may be smoother than moving every frame on the server (Unverified).

### 12. Facing, movement restriction and orthographic settings (Unverified: public information from 2024)
- Facing in Third Person Controls: "Movement" faces the movement input, "Twin-stick" faces the mouse direction, "Fixed" faces a set world direction (the device arrow). For how to use Fixed, see section 3.
- "Restrict movement" in Side Scroller Controls: when on, the player can move only along the device arrow and its opposite, and forces from other directions do not push them off that line. When off, only the view is fixed and the player can move in every direction. For a side-scrolling action game, combine this with a fixed point or fixed angle camera.
- Orthographic projection (no perspective) can be selected with "Projection Mode" on the fixed point and fixed angle camera devices.

## Anti-patterns
- Handling the order as attach camera → teleport.
- Reusing one Orbit device for multiple fixed viewpoints.
- Making an `@experimental` camera part (`fort_field_of_view_camera_modifier` as of v44.00) the production path in an island you publish.

## Related
- [SceneGraphCamera](SceneGraphCamera.md)
- [CinematicSequenceDevice](CinematicSequenceDevice.md)
- [MenuInputMapping](MenuInputMapping.md)
- [04_Gameplay_Platform/CameraDevicesForPublishing](../04_Gameplay_Platform/CameraDevicesForPublishing.md)
