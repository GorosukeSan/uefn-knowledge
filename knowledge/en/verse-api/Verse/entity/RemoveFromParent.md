# entity.RemoveFromParent

> Summary: Detaches an entity from its parent and removes it from the scene. Use it for anything you want gone, such as a collected coin or a broken wall.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

It does not destroy the entity: as long as you hold a reference, `AddEntities` can bring the same one back.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Goes on the parent of the bridge. Bridge is one of its children
drawbridge_component<public> := class<final_super>(component):
    @editable
    Bridge<public>:entity

    @editable
    HiddenSeconds:float = 3.0

    # We still hold the reference while it is detached, so the same entity comes back
    OpenForAWhile<public>()<suspends>:void =
        Bridge.RemoveFromParent()
        defer:
            Entity.AddEntities(array{Bridge})
        Sleep(HiddenSeconds)
```

The line that brings the bridge back is in a `defer`, so the bridge does not stay missing if this function is cancelled during `Sleep`.

## Behavior and notes
Removal cancels `OnSimulate` on the entity and its descendants, then runs `OnEndSimulation` and `OnRemovingFromScene`. When the entity comes back it does not resume; everything starts over from `OnAddedToScene`.

If you call `Entity.RemoveFromParent()` from your own `OnSimulate`, that `OnSimulate` stops too. Finish work such as adding points or playing a sound before the call.

It does not suit something that disappears and later restores itself, because the `OnSimulate` that would restore it has stopped. In that case keep the entity and turn off `Visible` and `Queryable` on its [mesh_component](../mesh_component/README.md). Removing and restoring from another entity, as in the sample, is fine.

Calling it on an entity without a parent does nothing, so there is no need to guard against a second call.

## Declaration
```verse
# Removes this entity from its parent. This is used to remove entities from the scene.
# * Components on this entity and its children will run through `OnEndSimulation` -> `OnRemovingFromScene`.
# * Entity can be added back later by using `NewParent.AddEntities`.
RemoveFromParent<native><final><public>():void
```

## Related
- [Coins that respawn](../../../uefn/06_Samples/CoinPickup.md)
