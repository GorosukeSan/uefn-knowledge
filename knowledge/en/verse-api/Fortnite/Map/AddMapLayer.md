# Map.AddMapLayer

> Summary: Adds a `map_layer` to the simulation entity. Registered layers are dropped when the round ends, add them again for the next round. Returns an error if the layer is already registered or the entity is not in a world.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Adds a `map_layer` to the simulation entity. Registered layers are dropped when the round ends, add them again for the next round. Returns an error if the layer is already registered or the entity is not in a world.
(Entity:entity).AddMapLayer<native><public>(Layer:map_layer(has_map_member_info)):result(void, add_map_layer_error)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- Extension function: call `X.AddMapLayer(...)` on a value of `entity`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `AddMapLayer on an entity not in the world → AddMapLayer on an entity in the world → the same layer again → number of GetMapLayers → RemoveMapLayer → RemoveMapLayer again → RemoveMapLayer of another unregistered layer → number of GetMapLayers` → `offWorld=error n=0 | inWorld=ok again=error n=1 | remove=ok removeAgain=error removeOther=error n=0`
- Partially verified (v44.00, in the editor): `Read GetMapLayers of a layer added to an entity from that entity, another entity and the simulation entity. RemoveFromParent the entity with the layer → after 0.5 seconds. Default of Priority, and NaN / Inf` → `prio default=0.000000 NaN=0.000000 Inf=0.000000 defaultWidth=500.000000 | own=1 other=1 sim=1 addFromOther=error | entity removed: own=0 sim=1 en=1 act=1 | removeFromOther=ok en=1 act=0`
- Verified (v44.00, in the editor; return value and the number of GetMapLayers): an error on an entity not in the world, success on an entity in the world, and an error on the second time for the same layer.
- Verified (v44.00, in the editor; the count seen from the simulation entity and IsActiveFor): registrations are kept in one place, the simulation entity. The layer remains and stays visible even after RemoveFromParent on the entity used to register. To remove it, call RemoveMapLayer.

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

addmaplayer_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Layer := MakeLayer()
        Result := Entity.AddMapLayer(Layer)
        if (Result.GetSuccess[]):
            Print("マップ層を登録した")
        else:
            Print("登録できなかった（ワールドにない、または登録済み）")
```
