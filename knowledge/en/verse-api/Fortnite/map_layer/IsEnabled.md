# map_layer.IsEnabled

> Summary: Succeeds if this layer is enabled. Fails if it is disabled.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
# Succeeds if this layer is enabled. Fails if it is disabled.
IsEnabled<override><native>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- v44.00: `IsEnabled of the registered layer → Disable → Enable, and IsActiveFor[P] when P is put in the group` → `noMember en=1 act=0 | addMember=ok en=1 act=1 | disabled en=0 act=1 | enabled en=1 act=1 | memberRemoved en=1 act=0 | layerRemoved act=0`
- v44.00: it stays successful with no players in the group, after removal and after unregistering. It fails only after Disable.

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

isenabled_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Layer := MakeLayer()
        Entity.AddMapLayer(Layer)
        if (Layer.IsEnabled[]):
            Print("The map layer is enabled")
        else:
            Print("The map layer is disabled")
```
