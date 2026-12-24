# generator

> Summary: The sequence returned by engine searches, taken out one item at a time with `for`. Move it into an array first when you need a count or an index.
> Applies to: UEFN v44.10 | Module: built in (no `using` needed)

## When to use it
You receive it from search functions such as `FindDescendantEntities` and `FindOverlapHits`. Your own code cannot create one. When a function of yours returns a list, use an ordinary array such as `[]entity`.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SpatialMath }

coin_tag<public> := class(tag){}

# Goes on the entity that has the coins below it
coin_finder_component<public> := class<final_super>(component):

    # Looking at one at a time is enough, so loop over the generator as is
    FindNearest<public>(From:vector3)<transacts><decides>:entity =
        var Nearest:?entity = false
        var NearestDistance:float = Inf
        for:
            Coin : Entity.FindDescendantEntitiesWithTag(coin_tag)
            CoinDistance := Distance(From, Coin.GetGlobalTransform().Translation)
            CoinDistance < NearestDistance
        do:
            set Nearest = option{Coin}
            set NearestDistance = CoinDistance
        Nearest?

    # A count is needed, so collect into an array first
    CountCoins<public>()<transacts>:int =
        Coins := for (Coin : Entity.FindDescendantEntitiesWithTag(coin_tag)):
            Coin
        Coins.Length
```

Choose by what you do with the result. To look at everything and keep one, or to do the same thing to every item, loop over it as is. If you need the count, the first item or an index, move it into an array.

An array can be used again as often as you like. Calling the search function again runs the search again.

## What works and what does not
| Code | Result |
| --- | --- |
| `for (Item : Found)` | Works. Filters, casts such as `Mesh := mesh_component[Item]` and nested loops work too |
| `for (Item : Found) { Item }` | Gives an array of the same items |
| `generator(entity)` as an argument or return type | Works. A `generator(mesh_component)` can be passed as `generator(component)` |
| `Found.Length` | Error 3506 |
| `Found[0]` | Error 3509 |
| Passing an array as a `generator(t)` argument | Error 3509 |
| Putting a `generator(t)` in a `[]t` variable | Error 3510 |
| Looping with `sync`, `race` or `rush` | Error 3552 (the same for arrays) |

## Behavior and notes
**The `I` in `I -> X` is not a number.** For an array `I` is the index, but for a `generator` both `I` and `X` are the item. Writing it is not an error; error 3509 appears only where you use `I` as a number. When you need the index, move the items into an array first.

**Rely only on an order that the function documents.** `FindSweepHits` is sorted by distance, but the functions that search children state no order. To sort, move the items into an array and sort that.

## Declaration
It is a built-in type, so no `using` is needed. Write the item type in parentheses.

```verse
generator(t)
```

## Functions that return a generator (v44.10)
| Function | Item type |
| --- | --- |
| `FindDescendantEntities(entity_type)`, `FindAncestorEntities(entity_type)` | The `entity` type you pass |
| `FindDescendantEntitiesWithComponent(…)`, `FindAncestorEntitiesWithComponent(…)` | `entity` |
| `FindDescendantComponents(component_type)`, `FindAncestorComponents(component_type)` | The `component` type you pass |
| `FindDescendantEntitiesWithTag(…)`, `FindAncestorEntitiesWithTag(…)` | `entity` |
| `FindOverlapHits(…)` | `overlap_hit` |
| `FindSweepHits(…)` | `sweep_hit` |
| `FindCreativeObjectsWithTag(…)` | `creative_object_interface` |
| `FindItems()` on an inventory | `entity` |
| `FindInventories()` on an inventory | `inventory_component` |

## Related
- [generator in the language guide](../../../verse-language/generator.md)
- [entity](../entity/README.md)
