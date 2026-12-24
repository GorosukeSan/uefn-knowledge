# entity.SetPresentableToPlayers

> Summary: Limits an entity to the players you name. Use it for a marker only one person should see, or an effect shown only to people inside an area.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

`false` means everyone, an array of players means only those players, and an empty array means no one. It is easy to misread `false` as "hidden".

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Shows a marker that only one player can see
private_marker_component<public> := class<final_super>(component):
    # Returns the marker. The caller removes it with RemoveFromParent
    ShowTo<public>(Viewer:player):entity =
        Marker := entity{}
        Marker.AddComponents(array{sphere_light_component{Entity := Marker}})
        # Decide the audience before it enters the scene
        Marker.SetPresentableToPlayers(option{array{Viewer}})
        Entity.AddEntities(array{Marker})
        Marker
```

If you restrict the entity after adding it to the scene, everyone can see it in the meantime. Decide the audience before `AddEntities`.

## Behavior and notes
You pass the list as it is at that moment. If the audience changes as people come and go, build the list again and pass it each time.

Setting it on a parent left `GetPresentableToPlayers()` on the child at `false` (v44.00). That value alone does not tell you whether the parent's setting affects how the child is shown.

Restricting the audience does not remove collision. In v44.10 people could stand on a floor that was presented to no one. To let them pass through, also turn off `Queryable` on the [mesh_component](../mesh_component/README.md).

It has no `<transacts>`, so it cannot be called inside an `if` condition. Decide the audience first and pass the result.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Assign the players that this entity will be presented to. False = presentable to everyone, array = presentable to no one.
(Entity:entity).SetPresentableToPlayers<native><public>(Players:?[]player):void
```
