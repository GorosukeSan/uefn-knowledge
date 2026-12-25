# interactable_component fixes and cautions (v44.00)

> Summary: The v44.00 release notes announce three fixes for `interactable_component` / `basic_interactable_component`: interaction possible from too far away, a component disabled before game start never being enabled again, and a component added at runtime not responding. v43.12 and earlier need workarounds.
> Applies to: UEFN v44.00

## Problem / Background
- Designs that build interaction targets at runtime (adding an interactable subclass with `AddComponents`, disabling it before start, limiting by distance) are likely to hit these three bugs.
- The only symptom is "no response", so it is hard to tell your own code from the bug.

## Solution

Each workaround here avoids the condition that triggers the bug. The release notes only say that the bugs are fixed and do not describe workarounds.

### 1. Interaction was possible from beyond the prompt distance (fixed in v44.00)
- The component could be used from outside the distance where the prompt appears.
- To guarantee the distance on v43.12 and earlier, measure the player's distance yourself in handlers such as `StartedEvent` and ignore far ones. The distance value itself is not published.

### 2. A component disabled before start could not be enabled again (fixed in v44.00)
- An `interactable_component` disabled before the game started (at placement or initialization) stayed disabled even after Enable.
- On v43.12 and earlier, disable it once after start, or leave it enabled and make `CanInteract` fail. The sample below is the latter.

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

gated_interactable_component<public> := class<final_super>(basic_interactable_component):
    var Open:logic = false

    # Block with a condition instead of Disable
    CanInteract<override>(Agent:agent)<decides><reads>:void =
        Open?

    # Caller: call this from the code that receives the game-start signal
    SetOpen<public>(Value:logic):void =
        set Open = Value
```
(type-checked, v44.10)

### 3. A component added at runtime did not respond if a mesh was already there (fixed in v44.00)
- Adding an `interactable_component` at runtime to an entity that already had a mesh left players unable to interact.
- On v43.12 and earlier, add the interactable before the mesh, or build an entity that already has both (prefab or `entity{}` construction) and add it with `AddEntities`.
- For showing the standard interaction prompt with an invisible box created at runtime, see section 12 of [Runtime entity construction, prefabs, following, and cleanup](RuntimeEntityConstruction.md).

## Anti-patterns
- Deciding that "no response" is a bug in your own logic before checking these three.

## Related
- [Runtime entity construction, prefabs, following, and cleanup](RuntimeEntityConstruction.md)
- [Constraints and workarounds of standard Scene Graph components / APIs](SceneGraphApiConstraints.md)
- [interactable_component API](../../verse-api/Verse/interactable_component/README.md)
