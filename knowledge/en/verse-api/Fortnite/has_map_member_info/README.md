# has_map_member_info

> Summary: Lets each viewer see a map you replaced from Verse with a different zoom or opacity.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## When to use it
A [map_layer](../map_layer/README.md) keeps its viewers together with information about each one. This interface is the type of that information, so every use of `map_layer` needs one class that implements it.

If everyone should see the same look, set `Appearance` to `false` and you are done. Give it a value when the same map should look different for some players, such as a wider view for scouts.

## How to use it
In this example most players see the map at 4x zoom, while scouts get a wider view at 2x. There is one map, and only the member information differs.

(type-checked, v44.10)
```verse
using { /Fortnite.com/UI/Map }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/SpatialMath }

# false uses the look of the layer
area_map_member := class(has_map_member_info):
    Appearance<override>:?map_appearance = false

area_map_component<public> := class<final_super>(component):
    # Length of one side of the area to show (cm)
    @editable
    MapWidth:float = 20000.0

    Viewers:agent_group(area_map_member) = agent_group(area_map_member){}
    var ActiveLayer:?map_layer(area_map_member) = false

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Layer := map_layer(area_map_member):
            Group := Viewers
            View := map_capture_source:
                Center := vector3{}
                Width := MapWidth
            Appearance := map_appearance{Zoom := map_zoom_fixed{Factor := 4.0}}
            Priority := 10.0
        Added := Entity.AddMapLayer(Layer)
        if (Added.GetSuccess[]):
            set ActiveLayer = option{Layer}
        else:
            Print("Could not register the map")

    OnEndSimulation<override>():void =
        if (Layer := ActiveLayer?):
            Entity.RemoveMapLayer(Layer)
        set ActiveLayer = false
        (super:)OnEndSimulation()

    ShowTo<public>(Agent:agent):void =
        Viewers.AddMember(Agent, area_map_member{})

    # Scouts see a wider area
    ShowToScout<public>(Agent:agent):void =
        ScoutView := map_appearance{Zoom := map_zoom_fixed{Factor := 2.0}}
        Viewers.AddMember(Agent, area_map_member{Appearance := option{ScoutView}})

    HideFrom<public>(Agent:agent):void =
        Viewers.RemoveMember(Agent)
```

The layer's look and the member's look are not mixed item by item. If you only write `Zoom`, as `ScoutView` does, the rest, such as opacity, comes from the defaults of [map_appearance](../map_appearance/README.md) and not from the layer. If the layer also changes the opacity, write the same value on the member.

To show a different image or area, this information is not enough. Create another `map_layer`.

## Behavior and notes
- If `Appearance` contains `NaN` or `Inf`, or a zoom factor of 0 or less, the member's look is ignored and the layer's look is used. When you calculate the zoom, make sure it is above 0.
- Calling `AddMember` for someone who is already in the group only replaces their information. The number of members does not grow, so the two functions in the example can be called in any order.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Per member settings for a `map_layer`.
has_map_member_info<native><public> := interface(member_info_interface):
    @available {MinUploadedAtFNVersion := 4400}
    # Appearance for this member instead of the layer appearance. Unset uses the layer appearance. An appearance with a `NaN`, `Inf` or `-Inf` value, or with a zoom factor that is not greater than `0.0`, is ignored, the member gets the layer appearance.
    Appearance<public>:?map_appearance = external {}
```

- `@available {MinUploadedAtFNVersion := 4400}` (usable in projects uploaded with v44.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Appearance` | `?map_appearance` | The look used only for this member. `false` uses the look of the layer. |

## Related
- [map_layer](../map_layer/README.md)
- [map_appearance](../map_appearance/README.md)
- [agent_group](../../Verse/agent_group/README.md)
