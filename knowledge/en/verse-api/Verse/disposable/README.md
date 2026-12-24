# disposable

> Summary: The interface for things you clean up with `Dispose()` when done. The everyday example is `creative_prop`, which disappears from the level.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
Take this type when you clean up different kinds of things together. If you also need to know whether they still exist, use [invalidatable](../invalidatable/README.md), which adds `IsValid[]`.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Remembers what was spawned in a round and removes it all at the end
round_cleanup := class:
    var Spawned:[]disposable = array{}

    Track(Item:disposable):void =
        set Spawned += array{Item}

    Clear():void =
        for (Item : Spawned):
            Item.Dispose()
        set Spawned = array{}
```

## Behavior and notes
Calling `Dispose()` twice on a `creative_prop` caused no error (v44.00), so it is fine if some of them were already destroyed.

When you implement it in your own class, ignoring the second call is up to you. `Dispose()` runs every time it is called.

## Declaration
```verse
# Implemented by classes whose instances have limited lifetimes.
disposable<native><public> := interface:
    # Cleans up this object.
    Dispose<public>():void
```

## Functions
| Function | Description |
| --- | --- |
| `Dispose` | Cleans the object up. A `creative_prop` disappears from the level |

## Related
- [creative_prop](../../Fortnite/creative_prop/README.md)
