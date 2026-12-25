# entity.AddEntities

> Summary: Makes the given entities children of this one. If this entity is in the scene, they enter the scene and start running.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

Use it to show something you created at runtime, and to move an existing entity to another parent. When moving, you do not need to call `RemoveFromParent` first.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Goes on a shelf entity. Moves picked-up items onto the shelf in a row
shelf_component<public> := class<final_super>(component):
    @editable
    SpacingCentimeters:float = 40.0

    # Returns true if the item is now on the shelf
    Store<public>(Item:entity):logic =
        SlotIndex := Entity.GetEntities().Length
        # It is detached from its previous parent automatically
        Entity.AddEntities(array{Item})
        if (Item.GetParent[] = Entity):
            Offset := transform{Translation := vector3{Left := SlotIndex * SpacingCentimeters}}
            Item.SetLocalTransform(Offset)
            true
        else:
            false
```

## Behavior and notes
Choose the parent by lifetime. Children leave the scene together with their parent, so put things you want to remove together under one parent, and put things that must outlive their owner under the root (`GetSimulationEntity[]`).

A child that already has a parent is detached from it and attached to the new one, and its own children move along. The components that moved end once and start over (v44.10). If they subscribe or create things in `OnBeginSimulation`, clean up in `OnEndSimulation`, or the number grows with every move.

There is no error when the attachment does not happen. Passing the entity itself, or passing a parent to its own child, left the hierarchy unchanged (v44.00). Adding children to a `player` or `agent` is ignored too (v44.10). To make sure, check `Item.GetParent[] = Entity` as in the sample. To attach something to a person, add it to the character's entity ([Attaching things to a player](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)).

For something only one person should see, call [SetPresentableToPlayers](SetPresentableToPlayers.md) before `AddEntities`.

## Declaration
```verse
# Adds the provided entities as children of this entity.
# * If child entity already has a parent, removes the entity from its current parent and adds it to the new one.
# * Added child entities will move through their lifetime methods until they match the state of the new parent.
AddEntities<native><final><public>(NewChildEntities:[]entity):void
```
