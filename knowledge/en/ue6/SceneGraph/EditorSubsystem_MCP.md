# Editing Scene Graph from MCP / Python: SceneGraphEditorSubsystem (UE6)

> Summary: SceneGraphEditorSubsystem exposes creating, changing and inspecting entities and prefabs to MCP and Python. Coordinates are engine XYZ in cm. Properties are read and written with ObjectToolset. Adding a second component of a key type fails, and prefab edits need ApplyPrefabEdits.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does

An API for AI tools and scripts to operate Scene Graph in the editor. The MCP toolset name is `EntityEditor.SceneGraphEditorSubsystem`. The console variable `SceneGraphEditorSubsystem.EnableToolset` (on by default) controls whether the tools are published. Python can call it even when disabled.

## How to use it

| Group | Tools |
|---|---|
| Create and add | `CreateEntity`, `AddComponent`, `CreatePrefab`, `CreatePrefabFromEntities` |
| Change | `SetEntityTransform`, `ReparentEntity`, `RenameEntity`, `ReplaceEntity` |
| Remove | `RemoveComponent`, `DeleteEntity` |
| Prefabs | `ApplyPrefabEdits`, `ResetPrefabInstance`, `BreakPrefabInstance` |
| Inspect | `DescribeWorld`, `ListEntities`, `GetComponents`, `GetEntityTransform`, `ListEntityClasses`, `ListComponentClasses`, `ListPrefabs`, `GetPrefab`, `DescribePrefab`, `GetPrefabOverrides`, `DescribeArchetypeChain` |

The basic flow:

1. Check class paths with `ListComponentClasses`.
2. Create an entity with `CreateEntity` and keep the returned handle.
3. Add components with `AddComponent`.
4. Change values by passing the handle to `ObjectToolset`'s `GetProperties` / `SetProperties` (this subsystem does not read or write properties).
5. Save the level and check behaviour in PIE.

Concrete arguments are in [ProjectSetup](ProjectSetup.md).

## How it works

- Each write can be undone. `CreatePrefab`, `CreatePrefabFromEntities` and `ApplyPrefabEdits` involve compilation and cannot.
- Failures come back as tool exceptions. Calling directly from C++ raises nothing and looks like success.
- The transform given to `CreateEntity` is in **world** space even with a parent.
- `GetEntityTransform` returns the parent's value if there is no transform_component.
- The entity limit of `DescribeWorld` only trims output, not traversal work. A non-empty `CoverageGaps` in the result means something was not seen.

## Pitfalls

- Coordinates are **XYZ (forward, right, up; cm)**, a different convention from the LUF axes shown in Verse and the editor.
- To change the light type, use `RemoveComponent` then `AddComponent`; another class of the same key type cannot be added.
- Passing a base class to `RemoveComponent` removes a derived one (Unverified).
- `DeleteEntity` refuses roots, prefab roots and members inherited by an instance.
- `ApplyPrefabEdits` cannot be used during PIE and does not save. Check compile error details in the editor UI.
- `ReplaceEntity` does not carry over children, components, overrides or references.
- `BreakPrefabInstance` recreates the entity, so use the new handle it returns.
- `DescribePrefab` cannot get Verse information for an unsaved prefab.
- Verse `OnBeginSimulation` does not run in the editor world.

## Related

- [ProjectSetup](ProjectSetup.md)
- [Prefab](Prefab.md)
- [uefn: McpEntityAndActorQuirks](../../uefn/05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)
