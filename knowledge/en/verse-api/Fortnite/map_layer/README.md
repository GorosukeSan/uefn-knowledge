# map_layer
> Summary: One map shown to players. It holds who sees it, what it shows, how it looks and its priority.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## How to use it
This shows a hand-drawn treasure map only to players who are exploring.

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI/Map }
using { /Verse.org/AgentGroup }
using { /Verse.org/Assets }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

treasure_map_member := class(has_map_member_info):
    # false uses the appearance of the layer
    Appearance<override>:?map_appearance = false

treasure_map_component<public> := class<final_super>(component):
    @editable
    MapImage<public>:texture

    # Side length of the area in the picture (cm)
    @editable
    MapWidth:float = 20000.0

    Explorers:agent_group(treasure_map_member) = agent_group(treasure_map_member){}
    var ActiveLayer:?map_layer(treasure_map_member) = false

    # Runs every round, so the layer is registered again each time
    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Layer := map_layer(treasure_map_member):
            Group := Explorers
            View := map_texture_source:
                Center := vector3{}
                Width := MapWidth
                Image := MapImage
            Priority := 10.0
        Added := Entity.AddMapLayer(Layer)
        if (Added.GetSuccess[]):
            set ActiveLayer = option{Layer}
        else:
            Print("Could not register the map")

    OnEndSimulation<override>():void =
        if (Layer := ActiveLayer?):
            Removed := Entity.RemoveMapLayer(Layer)
            if (Removed.GetError[]):
                Print("Could not remove the map")
        set ActiveLayer = false
        (super:)OnEndSimulation()

    ShowTo<public>(Agent:agent):void =
        Explorers.AddMember(Agent, treasure_map_member{})

    HideFrom<public>(Agent:agent):void =
        Explorers.RemoveMember(Agent)
```

Only players added with `ShowTo` see the new map, and `HideFrom` brings the original back. `Group` handles who is in; a single layer serves everyone. When the component ends, `RemoveMapLayer` takes the registration back.

## Behavior and notes
### One map per player
Maps do not stack. Of all enabled layers whose `Group` contains the player, only the one with the highest `Priority` is visible; between equal values, the one that became active later. You cannot "add a mark to the usual map", so draw the mark into the picture.

A [map_controller_device](../map_controller_device/README.md) joins the same ranking. An activated device counted like a layer with priority 0: it lost to 1 and won against -1 (v44.00). Give a map that must be seen at least 1.

### Checking what is visible
`IsActiveFor[Agent]` tells whether that player really sees the layer. Right after a change it still returns the old result, so wait a moment before reading (0.3 seconds was enough, v44.00). `IsEnabled[]` only means "not stopped" and succeeds even with nobody in the group.

### Values that are ignored
A `View` with a width of 0 or less, or a `Priority` of `NaN`, is ignored without an error and the old value stays. If nothing changes, suspect a calculated value.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# A map shown to the members of a group in place of the island map: what it shows - `View`, how it looks - `Appearance` and its rank - `Priority`. Layers do not stack. Each agent sees one layer, the enabled one with the highest `Priority` whose group holds them.
map_layer<native><public>(member_info:subtype(has_map_member_info)) := class<final><unique>(enableable):
    (/Fortnite.com/UI/Map/map_layer:)UI_Map_map_layer_Variance<private>():tuple(member_info) = external {}

    # Allows this layer to apply.
    Enable<override><native>():void

    # Stops this layer applying without unregistering it.
    Disable<override><native>():void

    # Succeeds if this layer is enabled. Fails if it is disabled.
    IsEnabled<override><native>()<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4400}
    # Who sees this map.
    Group<public>:agent_group_interface(member_info)

    @available {MinUploadedAtFNVersion := 4400}
    # The image and the area it covers. Every layer supplies one. Setting a view with a `NaN`, `Inf` or `-Inf` center component, or with a width that is `NaN`, `Inf`, `-Inf`, zero or negative, is ignored.
    var View<public>:map_source = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Appearance for the whole group. Setting an appearance with a `NaN`, `Inf` or `-Inf` opacity, walking opacity or zoom factor, or with a zoom factor that is zero or negative, is ignored.
    var Appearance<public>:map_appearance = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Highest priority wins. Between equal priorities the source that most recently became active for the agent wins: registered, enabled or holding the agent later. Map Controller devices take part in the same ordering. Setting it to `NaN`, `Inf` or `-Inf` is ignored.
    var Priority<public>:float = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Succeeds when this layer supplies the map the agent sees. Fails if another source or the island map does.
    IsActiveFor<native><public>(Agent:agent)<decides><reads>:void
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Group` | `agent_group_interface(member_info)` | Players who see this map. |
| `View` | `map_source` | What it shows and the area it covers. |
| `Appearance` | `map_appearance` | How it looks. |
| `Priority` | `float` | Priority. The highest wins. Defaults to 0. |

## Functions
| Function | Description |
| --- | --- |
| `Enable` | Lets the layer apply. |
| `Disable` | Stops it while keeping it registered. |
| `IsEnabled` | Succeeds if it is not stopped. |
| `IsActiveFor` | Succeeds if this player sees it now. |
| `UI_Map_map_layer_Variance` | Internal to the engine. Cannot be called. |

## Related
- [Map (functions for registering)](../Map/README.md)
- [Map Verse API](../../../uefn/03_UI_Presentation/MapVerseApi.md)
