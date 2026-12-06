# Decoupling logic from presentation (telling "it changed" with scene_event)

> Summary: A structure in which game-logic components do not know the presentation (meshes, materials, HUD, VFX) directly. State changes are sent only with `scene_event` via `SendDown` / `OnReceive`, and the receiving component decides the look. Swapping and reusing presentation gets easier, and a UI structure change no longer breaks things all over.
> Applies to: UEFN v43.00 | Confidence: declarations are Official docs (digest declarations); behavior and design advice are Unverified

## Problem / Background
- If the logic side walks directly into the HUD's internals (a deep reference such as `Controllers[P].HudWidget.Panel.Update(...)`), changing the UI structure breaks many places.
- If a logic component knows mesh and material names, it cannot be reused with a different look.

## Solution

### 1. The logic only sends a "changed" event to its own entity
- The logic component only does `SendDown` of a state-change event such as `life_changed_event{Remaining, Visible}` to its own entity.
- A presentation component (`*_visual_component`) attached to the same entity receives it and recolors, shows markers and so on. The logic knows neither meshes nor materials.
- Throttle presentation updates: repaint only when the value changes by a set amount (for example 5%), and toggle show/hide only when it switches (Unverified: design advice).
- Put markers created on the presentation side under a single collector entity and remove them together in `OnEndSimulation` (Unverified: a record of the design in the original implementation).
- `scene_event` is an interface, so implement events as classes (a struct cannot inherit).
- If the same entity has several receivers, `OnReceive` returns `false` so that the event is not consumed (Unverified: the original implementation was recorded as not consuming the event; the behavior of `false` itself was not checked in a live session).

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

life_changed_event<public> := class(scene_event):
    Remaining<public>:float
    Visible<public>:logic

# Logic side: knows nothing of the look and only sends to its own entity. Someone calls it when the remaining value changes
life_logic_component<public> := class<final_super>(component):
    NotifyLife<public>(Remaining:float):void =
        Entity.SendDown(life_changed_event{Remaining := Remaining, Visible := true})

# Presentation side: attach to the same entity. Remaining is 0 to 1, so it repaints only when the value changed by 0.05 (5%) or more
life_visual_component<public> := class<final_super>(component):
    var LastShown:float = -1.0

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (E := life_changed_event[SceneEvent], Abs(E.Remaining - LastShown) >= 0.05):
            set LastShown = E.Remaining
            Repaint(E.Remaining)
        false

    Repaint(Value:float):void = {}
```
- `scene_event` is an interface, and `OnReceive<override>(SceneEvent:scene_event):logic` and `SendDown(SceneEvent:scene_event):logic` are declarations in the digest (v43.00).

### 2. Connect per-player features through "events to the same player's view"
- Example: put the always-running player feature (logic), the HUD and the VFX attached to the player in separate entities / components.
- The logic sends events under the player's slot, and the HUD view and the VFX view each receive them. They do not reference each other directly.

### 3. In the UI -> game direction too, send only numbers or events
- The UI sends only "which button number was pressed" or "which mode was chosen". The mapping from number to object and the confirmation of the choice (decided by whoever chose first, the choice cleared on stop, and so on) belong to the game-side component.
- Gather calls that depend on the UI structure into methods of the player controller (for example `SetCountdownLocked(Player, Locked)`).

## Anti-patterns
- Walking from a manager directly into UI parts to rewrite them.
- Giving a logic component an `@editable` material or mesh.
- Repainting every time the value changes.

## Related
- [UIStateSynchronization](UIStateSynchronization.md)
- [PlayerWidgetLifecycle](PlayerWidgetLifecycle.md)
