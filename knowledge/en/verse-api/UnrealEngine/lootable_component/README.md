# lootable_component

> Summary: The base of components that return contents on request.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## When to use it
To draw from a list of options, use the ready-made [basic_lootable_component](../basic_lootable_component/README.md). Derive from this type when you want to decide in some other way. For example, a chest that always gives a key the opener does not have can be made by writing `SelectLoot` yourself.

If the opening code looks for `GetComponent[lootable_component]`, the same code opens chests that decide differently. It is `@experimental`, so published islands cannot use it (as of v44.10).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# A component for entities that can return loot on request.
lootable_component<public> := class<final_super><abstract>(component):
    # Returns loot entities, as determined by `Instigator`.
    # Fails if a loot selection cannot be made.
    SelectLoot<public>(Instigator:?entity)<transacts><decides>:[]entity
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description |
| --- | --- |
| `SelectLoot` | Returns the content entities. The argument is who opened it, or `false`. Fails if nothing can be selected. |
