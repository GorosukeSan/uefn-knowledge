# Separating logic from visuals (state-change event → visual component)

> Summary: A logic component knows nothing about meshes, materials or VFX and only sends a "changed" event to its own entity. A separate component attached to the same entity receives it and draws. This is essential when separating a shared library from project-specific visuals. The same idea applies when mass-producing visuals with PCG: do not attach logic to PCG output, but place it on a separate entity ([05_Tooling_AIWorkflow/PcgAndSceneGraph](../05_Tooling_AIWorkflow/PcgAndSceneGraph.md)).
> Applies to: UEFN v43.00 | Confidence: Unverified (a design pattern; API names were checked against the declarations in the v43.00 digest)

## Problem / Background
- If you write visuals directly into logic, the library cannot be shared between projects and you touch the logic every time you swap the visuals.
- A coupling arises where removing the visuals also stops the effect.

## Solution

### 1. Notify the same entity of state with an enum / value event
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

node_state<public> := enum{Unreached, Succeeded, Failed}

node_state_event<public> := class<concrete>(scene_event):
    State<public>:node_state = node_state.Unreached

# Logic side: knows nothing about visuals and only sends the state to each component on the same entity
node_logic_component<public> := class<final_super>(component):
    SetState(State:node_state):void =
        for (Component : Entity.GetComponents()):
            Component.SendDown(node_state_event{State := State})

    # Example caller: change the state after some condition is met
    OnSimulate<override>()<suspends>:void =
        Sleep(1.0)
        SetState(node_state.Succeeded)

# Visual side (attached to the same entity; several can be used together)
node_visual_component<public> := class<final_super>(component):
    SetColor(Name:string):void = {}   # in practice, rewrite a material and so on

    OnReceive<override>(SceneEvent:scene_event):logic =
        if (E := node_state_event[SceneEvent]):
            case (E.State):
                node_state.Succeeded => SetColor("green")
                node_state.Failed => SetColor("red")
                _ => SetColor("gray")
        false
```
(type-checked, v44.00)

### 2. Granularity of change notifications
- Send value changes (remaining lifetime, target position, path) as something like `xxx_changed_event{Remaining, Visible}`.
- The visual side thins them out on the receiving end, for example "repaint only when it changes by 5% or more" or "toggle visibility only when it switches".

### 3. Put markers made by the visuals under one grouping entity
Calling `RemoveFromParent` on the grouping entity in `OnEndSimulation` deletes them all at once.

### 4. Include "the effect remains even with the visuals removed" in the verification steps
Separate the effect component from the visuals (glow and so on), and confirm that the effect still works with the visuals removed.

### 5. Two layers: shared and specific
The shared layer only sends "changed", and the specific layer's visual components / Widgets / VFX Kits receive it. References point only from the specific layer to the shared layer ([SystemKitFolderConvention](SystemKitFolderConvention.md)).

## Anti-patterns
- A logic component calling GetComponent on `mesh_component` or a material directly and rewriting it.
- Rewriting the material unconditionally every frame.

## Related
- [SystemKitFolderConvention](SystemKitFolderConvention.md)
- [SceneEventConsumption](SceneEventConsumption.md)
- [05_Tooling_AIWorkflow/PcgAndSceneGraph](../05_Tooling_AIWorkflow/PcgAndSceneGraph.md)
