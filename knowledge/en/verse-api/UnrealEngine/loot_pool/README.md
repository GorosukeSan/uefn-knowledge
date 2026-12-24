# loot_pool

> Summary: The base type of anything loot is drawn from. The subclass decides what comes out.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/LootPools`

## When to use it
Usually you use the derived [weighted_loot_pool](../weighted_loot_pool/README.md). Derive your own from this type when you do not want a random pick. A pool that always returns one fixed item looks like this.

```verse
guaranteed_pool := class(loot_pool):
    Reward:castable_concrete_subtype(entity)

    SelectLoot<override>(Context:loot_context)<transacts><decides>:[]entity =
        array{Reward{}}
```

Your pool can go into `AddLootPool` or inside a [weighted_loot_entry_pool](../weighted_loot_entry_pool/README.md). It is `@experimental`, so published islands cannot use it (as of v44.10).

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4310}
@experimental
# Base class of all loot-generating classes.
loot_pool<native><public> := class<abstract><unique>:
    # Returns the entities to be granted as loot, as determined by `Context`.
    # Fails if a loot selection cannot be made.
    SelectLoot<public>(Context:loot_context)<transacts><decides>:[]entity
```

- `@available {MinUploadedAtFNVersion := 4310}` (usable in projects uploaded with v43.10 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Functions
| Function | Description |
| --- | --- |
| `SelectLoot` | Returns the entities to give out. Fails if nothing can be selected. |
