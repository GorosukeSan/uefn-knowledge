# Map.GetMapLayers

> Summary: Returns the registered map layers on the simulation entity. They are the live layers, only the concrete `member_info` is erased.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Returns the registered map layers on the simulation entity. They are the live layers, only the concrete `member_info` is erased.
(Entity:entity).GetMapLayers<native><public>()<reads>:[]map_layer(has_map_member_info)
```

## Properties (from the declaration)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)
- Extension function: call `X.GetMapLayers(...)` on a value of `entity`

## Behavior in the editor
- Verified (v44.00, in the editor; agrees with the return values of AddMapLayer / RemoveMapLayer): 0 before registering, 1 after, 0 after removing. 0 on an entity not in the world.
- Partially verified (v44.00, in the editor): registering 2 layers on one entity and 1 on another gives 3 when read from either entity. Reading from the simulation entity gives the same number.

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

getmaplayers_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Entity.AddMapLayer(MakeLayer())
        Layers := Entity.GetMapLayers()
        Print("登録中のマップ層: {Layers.Length} 個")
```
