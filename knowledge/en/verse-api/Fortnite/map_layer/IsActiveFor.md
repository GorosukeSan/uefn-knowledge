# map_layer.IsActiveFor

> Summary: Succeeds when this layer supplies the map the agent sees. Fails if another source or the island map does.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Succeeds when this layer supplies the map the agent sees. Fails if another source or the island map does.
IsActiveFor<native><public>(Agent:agent)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Layers of priority 1 and 2 → which is IsActiveFor → set Priority of the priority 1 layer to 3 → 2 tied (registered later) → Disable → Enable the one registered first → a layer on another entity (priority 5)` → `A1=0 B2=1 | A3=0 B2=1 | tie A2=0 B2=1 | tie after A re-enable A2re=0 B2=1 | other entity A2=0 C5=0`
- Partially verified (v44.00, in the editor): `Register priority 1 (A) and 2 (B) on the same entity → A to 3 → A to 2 (tie) → Disable → Enable A again → priority 5 (C) on another entity → Disable C → remove B. Read each 0.3 seconds after the change (IsActiveFor of A/B/C)` → `A1B2:[010] A3B2:[100] A2B2:[010] A.Disable:[010] A.Enable:[100] C5:[001] layers E=3 E2=3 C.Disable:[100] removeA:[010] end:[000]`
- Partially verified (v44.00, in the editor): with priorities 3 and 2, 3 succeeds; on a tie, the one enabled later; after Disable or removal, the next layer. Right after a change the previous result is returned, so wait a moment before reading.

## Example
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /Fortnite.com/UI/Map }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /Fortnite.com/Playspaces }
using { /UnrealEngine.com/Temporary/Diagnostics }

map_viewer := class(has_map_member_info){}

isactivefor_example := class<final_super>(component):
    Viewers:agent_group(map_viewer) = agent_group(map_viewer){}

    MakeLayer():map_layer(map_viewer) =
        View := map_capture_source{Center := vector3{Left := 0.0, Up := 0.0, Forward := 0.0}, Width := 100000.0}
        return map_layer(map_viewer){Group := Viewers, View := View}

    OnSimulate<override>()<suspends>:void =
        Layer := MakeLayer()
        Entity.AddMapLayer(Layer)
        if (Playspace := Entity.GetPlayspaceForEntity[]):
            for (Player : Playspace.GetPlayers()):
                if (Layer.IsActiveFor[Player]):
                    Print("この層が表示されている")
                else:
                    Print("この層は表示されていない")
```
