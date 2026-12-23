# Entity Prefabs and when Verse can construct them (UE6)

> Summary: A prefab is a Blueprint whose parent is entity (UEntityPrefab). Its Verse class is written to the digest by asset reflection. If even one field has no value, it is not concrete and cannot be constructed with {} in Verse.
> Applies to: UE6 development branch (main, 2026-11) | Confidence: Source-read

## What it does

A prefab turns an entity tree (components and children) into a reusable asset. Each placed instance saves its differences from the prefab (additions, removals, changes).

## How to use it

- Create one through its dedicated factory; it does not appear in the normal "create Blueprint class" list. One variant adds a transform_component.
- A Blueprint whose parent is `entity` / `simulation_entity` always becomes an Entity Prefab.
- You can create a prefab from placed entities. For MCP operations see [EditorSubsystem_MCP](EditorSubsystem_MCP.md).

From Verse, construct the class that appears in the digest and add it to a parent. For a prefab named `my_crate` (Unverified; match the class name and `using` to your project's digest):

```verse
# fragment
if (Root := Entity.GetSimulationEntity[]):
    Crate := my_crate{}
    Root.AddEntities(array{Crate})
```

## How it works

### How it appears in the digest

- The parent class is the one set in the editor for projects that meet the conditions (decided by the uploaded-at version); under older conditions it is always `entity`.
- `<concrete>` is added when the conditions are met.
- The read and construct access specifiers are applied only when **both** are set.
- Besides the prefab class, an asset reference value (name with `_asset`) is also emitted.

### When it is concrete

Every property in the generated class is visited, including children. **If any one has no value, the prefab is not concrete.** A component with an empty required `@editable` anywhere causes this. The result is saved in the asset, so it is known without loading it. Old assets count as not concrete until resaved.

### Overrides

- Components and child entities use UE's per-element delta saving (Overridable Serialization).
- The `Entity` reference to the owner is never copied from the prefab; it is always the instance's own.
- A recompile rebuilds instances from deltas, and old instances get no end notifications.
- Duplicates of the same key type are removed at initialization ([Component](Component.md)).

## Pitfalls

- If `my_crate{}` does not compile, look for unset fields first, then save the prefab.
- Setting only one access specifier does not change the digest.
- Prefab edits do not reach placed instances until the prefab is compiled (applied).

## Related

- [Entity](Entity.md)
- [UEFN_Diff](UEFN_Diff.md)
