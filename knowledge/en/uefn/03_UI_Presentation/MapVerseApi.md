# Map Verse API (Replacing the Minimap / Full Map with map_layer)

> Summary: How to use `map_layer` of `/Fortnite.com/UI/Map`, added in v44.00, when you want to show each player (or group) a different image, range or look instead of the island map. Each player sees only one layer, and the one with the highest Priority wins. Registered layers are discarded at the end of a round, so call `AddMapLayer` again every round.
> Applies to: UEFN v44.00 | Confidence: Official docs (digest declarations and the v44.00 release notes; runtime behavior not confirmed)

## Problem / Background
- Up to v43.12, changing the look of the map required placing a Map Controller device, and there was no Verse API to switch it per person.
- v44.00 added the `/Fortnite.com/UI/Map` module (digest declarations; not marked `@experimental`). The v44.00 release notes also list it as the Map Verse API.

## Solution

### 1. How it works: register a map_layer on a simulation entity
- `map_layer(member_info)` is "the map shown to group members instead of the island map". It is `enableable` (`Enable` / `Disable` / `IsEnabled`) and `<final><unique>`.
  - `Group:agent_group_interface(member_info)`: who sees it (`/Verse.org/AgentGroup`). `member_info` is a type implementing `has_map_member_info`, and each member can override `Appearance:?map_appearance` (the layer's look if unset).
  - `var View:map_source`: what is shown. `map_capture_source` (captures the world in real time) / `map_texture_source` (`Image:texture`) / `map_material_source` (`Material:material`). Common to all: `Center:vector3` (world coordinates) and `Width` (side of the square, cm, greater than 0).
  - `var Appearance:map_appearance`: `Zoom` (`map_zoom_fixed{Factor}` / `map_zoom_full_frame`), `Shape` (Default / Square / Circular), `RotationMode` (Default / On / Off), `Opacity` (0–1), `WalkingOpacity:?float`, `ShowInfoPanel`, `MaskedMaterial:?material` (has no effect on live capture).
  - `var Priority:float`.
- Register: `(Entity:entity).AddMapLayer(Layer):result(void, add_map_layer_error)`. Add it to a simulation entity. It errors if already registered or if the entity is not in the world. Remove with `RemoveMapLayer`; list with `GetMapLayers()`.
- A setting containing `NaN` / `Inf` / a width or factor of 0 or less is "ignored" (no error; the previous value stays). When computing values, check the range before passing them in (Unverified: based on the digest description; not confirmed at runtime).

### 2. Which layer is visible (priority rules)
- **Layers do not overlap.** Each player sees only one, "the one with the highest `Priority` among layers that are enabled (Enable) and have a group containing that player".
- With equal priority, the one that became active last for that player wins (the later registration, Enable or joining the group) (Unverified: based on the digest description; not confirmed at runtime).
- **Map Controller devices are part of the same ranking.** When using them together, decide the numbers along with the device's priority.
- `Layer.IsActiveFor[Agent]` tells whether a layer is currently visible (it fails if another source or the island map is visible).
- The winning layer's `map_appearance` is used as a whole (no per-item mixing).

### 3. Register again every round
- Registered layers are **discarded at the end of a round**. Call `AddMapLayer` again at the start of the next round (digest explanation and v44.00 release notes). Put the registration in a process that runs at the start of a round (such as `OnBeginSimulation`).
- If you only want to pause temporarily, use `Disable()` instead of `RemoveMapLayer` (the registration remains).

### Register
Creating a `map_layer` (`Group` / `View` / `Appearance` / `Priority`) and `AddMapLayer`. `AddMapLayer` returns a `result`, so check for success before calling `Enable()`.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/AgentGroup }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/UI/Map }

# No per-member override: every member uses the layer's appearance.
plain_map_member_info := class(has_map_member_info):
    Appearance<override>:?map_appearance = false

# Where it lives: attach to an entity in the simulation. OnBeginSimulation runs at the start of each round.
map_layer_component<public> := class<final_super>(component):
    var Members:agent_group(plain_map_member_info) = agent_group(plain_map_member_info){}
    var Layer:?map_layer(plain_map_member_info) = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # Registered layers are dropped at the end of a round, so create and register again every round.
        NewLayer := map_layer(plain_map_member_info){
            Group := Members,
            View := map_capture_source{Center := vector3{Forward := 0.0, Left := 0.0, Up := 0.0}, Width := 20000.0},
            Appearance := map_appearance{Zoom := map_zoom_full_frame{}, Shape := map_shape.Default, RotationMode := map_rotation_mode.Default, Opacity := 1.0, ShowInfoPanel := true, WalkingOpacity := false, MaskedMaterial := false},
            Priority := 10.0}
        Result := Entity.AddMapLayer(NewLayer)
        if (Result.GetSuccess[]):
            NewLayer.Enable()
            set Layer = option{NewLayer}

    # Show this layer to a player.
    ShowTo<public>(Agent:agent):void =
        Members.AddMember(Agent, plain_map_member_info{})
```

### Pause temporarily
If you only want to stop it for a while, use `Disable()` / `Enable()` (the registration stays).

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/AgentGroup }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/UI/Map }

# No per-member override: every member uses the layer's appearance.
plain_map_member_info := class(has_map_member_info):
    Appearance<override>:?map_appearance = false

# Where it lives: attach to an entity in the simulation. OnBeginSimulation runs at the start of each round.
map_layer_component<public> := class<final_super>(component):
    var Members:agent_group(plain_map_member_info) = agent_group(plain_map_member_info){}
    var Layer:?map_layer(plain_map_member_info) = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # Registered layers are dropped at the end of a round, so create and register again every round.
        NewLayer := map_layer(plain_map_member_info){
            Group := Members,
            View := map_capture_source{Center := vector3{Forward := 0.0, Left := 0.0, Up := 0.0}, Width := 20000.0},
            Appearance := map_appearance{Zoom := map_zoom_full_frame{}, Shape := map_shape.Default, RotationMode := map_rotation_mode.Default, Opacity := 1.0, ShowInfoPanel := true, WalkingOpacity := false, MaskedMaterial := false},
            Priority := 10.0}
        Result := Entity.AddMapLayer(NewLayer)
        if (Result.GetSuccess[]):
            NewLayer.Enable()
            set Layer = option{NewLayer}

    # Show this layer to a player.
    ShowTo<public>(Agent:agent):void =
        Members.AddMember(Agent, plain_map_member_info{})

    # Stop the layer for a while. It stays registered, so Resume brings it back.
    Pause<public>():void =
        if (Current := Layer?):
            Current.Disable()

    Resume<public>():void =
        if (Current := Layer?):
            Current.Enable()
```

### Check whether it is currently shown
`IsActiveFor[Agent]` is a failable expression, so call it inside a condition such as `if`.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/AgentGroup }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/UI/Map }

# No per-member override: every member uses the layer's appearance.
plain_map_member_info := class(has_map_member_info):
    Appearance<override>:?map_appearance = false

# Where it lives: attach to an entity in the simulation. OnBeginSimulation runs at the start of each round.
map_layer_component<public> := class<final_super>(component):
    var Members:agent_group(plain_map_member_info) = agent_group(plain_map_member_info){}
    var Layer:?map_layer(plain_map_member_info) = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        # Registered layers are dropped at the end of a round, so create and register again every round.
        NewLayer := map_layer(plain_map_member_info){
            Group := Members,
            View := map_capture_source{Center := vector3{Forward := 0.0, Left := 0.0, Up := 0.0}, Width := 20000.0},
            Appearance := map_appearance{Zoom := map_zoom_full_frame{}, Shape := map_shape.Default, RotationMode := map_rotation_mode.Default, Opacity := 1.0, ShowInfoPanel := true, WalkingOpacity := false, MaskedMaterial := false},
            Priority := 10.0}
        Result := Entity.AddMapLayer(NewLayer)
        if (Result.GetSuccess[]):
            NewLayer.Enable()
            set Layer = option{NewLayer}

    # Show this layer to a player.
    ShowTo<public>(Agent:agent):void =
        Members.AddMember(Agent, plain_map_member_info{})

    # Succeeds when this layer is the map the player sees. Fails if another source or the island map is shown.
    IsShownTo<public>(Agent:agent)<decides><reads>:void =
        Current := Layer?
        Current.IsActiveFor[Agent]
```

Unverified: the code above is built from the digest signatures and checked only up to types. Confirm the runtime behavior (layer creation and appearance) in a live session.

### 4. Beware of name collisions (Unverified)
- A project that has its own module, folder or function named `Map` may find `Map` ambiguous once it uses `/Fortnite.com/UI` (the same kind of collision as `UI` in `/Verse.org/SceneGraph` in v44.00; not confirmed in a real build). If it collides, write your side from the parent module or fully qualify it.

### 5. Swap the whole appearance per game state (syntax Build-verified (v44.00); not checked in a live session)
```verse
# fragment: Layer is a registered map_layer; Center and Width are the area to show
set Layer.View = map_capture_source{Center := Center, Width := Width}
set Layer.Appearance = map_appearance{Zoom := map_zoom_fixed{Factor := 2.5}, Shape := map_shape.Circular, RotationMode := map_rotation_mode.On}
set Layer.Priority = 10.0
```
- Keep states such as normal, searching and focused in an enum, and build and assign a `map_appearance` only when the state changes.
- As of v44.00, `map_appearance` has no field for where on screen the minimap goes. To show it at the bottom of the screen or elsewhere, draw your own radar UI and give it a different role from the built-in minimap.
- `map_capture_source` renders the actual scenery, so a marker facing upward attached to a moving object is expected to show up on the map (Unverified). For dark scenes see [DarknessAndFlashlight](DarknessAndFlashlight.md).

## Anti-patterns
- Calling `AddMapLayer` only once in the first round and not noticing that the map is back from the second round on.
- Stacking layers that differ only in part, believing several layers are visible at once (only one is visible).
- Adding layers without considering the Map Controller device's priority.

## Related
- [FortniteHUDControl](FortniteHUDControl.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
