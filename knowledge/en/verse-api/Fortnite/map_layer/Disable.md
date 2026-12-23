# map_layer.Disable

> Summary: Stops this layer applying without unregistering it.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
# Stops this layer applying without unregistering it.
Disable<override><native>():void
```

## Properties (from the declaration)
- Overriding base functions
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `IsEnabled / IsActiveFor for register → Disable → Enable → remove the member → add again (waiting 0.3 seconds each)` → `registered en=1 act=1 | disabled en=0 act=0 | enabled en=1 act=1 | memberRemoved en=1 act=0 | memberAdded en=1 act=1 | layerRemoved en=1 act=0`
- Verified (v44.00, in the editor; IsEnabled and IsActiveFor): reading in the same process right after Disable, IsEnabled failed but IsActiveFor still succeeded. After 0.3 seconds both fail. The registration remains.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI/Map }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

map_viewer := class(has_map_member_info){}

disable_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Layer := MakeLayer()
        Entity.AddMapLayer(Layer)
        Layer.Disable()
```
