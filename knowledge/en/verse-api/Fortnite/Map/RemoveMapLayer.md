# Map.RemoveMapLayer

> Summary: Removes a `map_layer` from the simulation entity. Returns an error if the layer is not registered.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Removes a `map_layer` from the simulation entity. Returns an error if the layer is not registered.
(Entity:entity).RemoveMapLayer<native><public>(Layer:map_layer(has_map_member_info)):result(void, remove_map_layer_error)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- Extension function: call `X.RemoveMapLayer(...)` on a value of `entity`

## Behavior in the editor
- v44.00: `GetMapLayers and IsActiveFor when the entity with the layer is RemoveFromParent-ed (leaves the world)` → `inWorld n=1 act=1 | afterRemoveFromParent n=0 act=1`
- v44.00: succeeds for a registered layer, errors after removal and for an unregistered layer.
- v44.00: it could be removed even from an entity different from the one used to register.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI/Map }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/Diagnostics }

map_viewer := class(has_map_member_info){}

removemaplayer_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Layer := MakeLayer()
        Entity.AddMapLayer(Layer)
        Result := Entity.RemoveMapLayer(Layer)
        if (Result.GetSuccess[]):
            Print("Map layer removed")
        else:
            Print("Could not remove (not registered)")
```
