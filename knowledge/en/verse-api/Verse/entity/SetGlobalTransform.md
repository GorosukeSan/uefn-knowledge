# entity.SetGlobalTransform

> Summary: Places an entity by its world position, rotation and scale. Use it when you know the destination in world coordinates, such as "appear at this point" or "move to that thing's feet".
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Moves an object through a list of places
relocator_component<public> := class<final_super>(component):
    # Marker entities placed at the destinations
    @editable
    Destinations:[]entity = array{}

    @editable
    StaySeconds:float = 3.0

    OnSimulate<override>()<suspends>:void =
        for (Destination : Destinations):
            Sleep(StaySeconds)
            MoveTo(Destination.GetGlobalTransform().Translation)

    # Replaces only the position and keeps rotation and scale
    MoveTo(Position:vector3):void =
        var NewTransform:transform = Entity.GetGlobalTransform()
        set NewTransform.Translation = Position
        Entity.SetGlobalTransform(NewTransform)
```

Passing a newly built `transform` also resets rotation and scale. Reading the current value and replacing only the position keeps them.

## Choosing between similar functions
If you think in offsets from the parent, `SetLocalTransform` is easier. For smooth movement over time, giving the motion to a [keyframed_movement_component](../keyframed_movement_component/README.md) is simpler than calling this every frame.

This function can move a person too, but use `TeleportTo[]` first, because it fails when the move is not possible. With either one, a destination above the floor can pull the character back toward the start. Match the destination to the floor height and check where they arrived (item 1 of [Player teleport, rotation changes and stasis](../../../uefn/04_Gameplay_Platform/TeleportAndStasis.md)).

## Behavior and notes
Writing to a character's entity also turns the player's view (v44.00 release notes).

If you move a parent and read a child's `GetGlobalTransform()` in the same frame, you may get the old value, as happened in v43.00. Wait at least one frame, for example with `Sleep(0.0)`, before using the child's new position.

Moving a prefab created at runtime from inside `OnBeginSimulation` left its children behind (v43.00). If you move it in `OnSimulate` after `Sleep(0.0)`, the children follow.

A missing `transform_component` is added automatically. `<predicts>` code running on a client cannot add one, so give the entity its component beforehand.

According to the digest, writes from `<predicts>` code on a client are also refused when something outside Scene Graph drives the transform, such as a character's movement, or when the entity or an ancestor follows an origin.

## Declaration
```verse
# Sets the global transform of this entity, in the case the entity does not have a transform_component it will create one and set its global transform, except from <predicts> code on a client, which can't add one: give the entity its transform_component outside <predicts>. From <predicts> code on a client it moves the local copy, which the replicated transform later confirms or corrects, unless something outside Scene Graph drives that transform, such as a character's movement, or it follows an origin, itself or through an ancestor, where the write is refused.
(InEntity:entity).SetGlobalTransform<native><public>(NewGlobalTransform:(/Verse.org/SpatialMath:)transform)<transacts><predicts>:void
```
