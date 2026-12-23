# map_layer

> Summary: A map shown to the members of a group in place of the island map: what it shows - `View`, how it looks - `Appearance` and its rank - `Priority`. Layers do not stack. Each agent sees one layer, the enabled one with the highest `Priority` whose group holds them.
> Applies to: UEFN v44.10 | Confidence: Verified (some items) | Module: `/Fortnite.com/UI/Map`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Group` | `Group<public>:agent_group_interface(member_info)` | Who sees this map. |
| `View` | `var View<public>:map_source = external {}` | The image and the area it covers. Every layer supplies one. Setting a view with a `NaN`, `Inf` or `-Inf` center component, or with a width that is `NaN`, `Inf`, |
| `Appearance` | `var Appearance<public>:map_appearance = external {}` | Appearance for the whole group. Setting an appearance with a `NaN`, `Inf` or `-Inf` opacity, walking opacity or zoom factor, or with a zoom factor that is zero |
| `Priority` | `var Priority<public>:float = external {}` | Highest priority wins. Between equal priorities the source that most recently became active for the agent wins: registered, enabled or holding the agent later. |

## Functions
| Function | Description (digest) |
| --- | --- |
| [UI_Map_map_layer_Variance](UI_Map_map_layer_Variance.md) |  |
| [Enable](Enable.md) | Allows this layer to apply. |
| [Disable](Disable.md) | Stops this layer applying without unregistering it. |
| [IsEnabled](IsEnabled.md) | Succeeds if this layer is enabled. Fails if it is disabled. |
| [IsActiveFor](IsActiveFor.md) | Succeeds when this layer supplies the map the agent sees. Fails if another source or the island map does. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `set View with Width NaN, 0, -1, Inf and Center NaN → read back View.Width (is it ignored?) → set with a valid value` → `default=10000.000000 NaN=10000.000000 zero=10000.000000 neg=10000.000000 Inf=10000.000000 centerNaN=10000.000000 good=7000.000000 centerF=100.000000`
- Partially verified (v44.00, in the editor): `Look of map_layer and map_appearance (1 field per step; captured at each step)` → `done`
- Verified (v44.00, in the editor; AddMapLayer return value and the screen): the View and Appearance of the registered layer appeared on the minimap screen as specified. The full explanation is summarized → MapLayer.
- Partially verified (v44.00, in the editor): defaults: Priority 0, View Width 500. Putting NaN or Inf in Priority leaves it 0.
