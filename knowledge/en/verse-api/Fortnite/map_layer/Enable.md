# map_layer.Enable

> Summary: Allows this layer to apply.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
# Allows this layer to apply.
Enable<override><native>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Verified (v44.00, in the editor; IsEnabled and IsActiveFor): after Disable both IsEnabled and IsActiveFor fail, and Enable brings both back to success (read after waiting 0.3 seconds). Within the same priority, the re-enabled layer wins.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI/Map }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

map_viewer := class(has_map_member_info){}

enable_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Layer := MakeLayer()
        Entity.AddMapLayer(Layer)
        Layer.Enable()
```
