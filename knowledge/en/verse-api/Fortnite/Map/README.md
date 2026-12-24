# Map (module-level functions and values)
> Summary: The module for replacing the minimap and full map from Verse, per player. Each map is a [map_layer](../map_layer/README.md), registered with the functions here.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/UI/Map`

## What each type does
| To decide | Type |
| --- | --- |
| What it shows | The [map_source](../map_source/README.md) family (live view of the world, texture, material) |
| How it looks | [map_appearance](../map_appearance/README.md) (zoom, shape, opacity) |
| Who sees it | [agent_group](../../Verse/agent_group/README.md) and `has_map_member_info` |
| One map made of these three | [map_layer](../map_layer/README.md) |

If you only change the mapped area by location, placing a [map_controller_device](../map_controller_device/README.md) is simpler. Use this module to show different maps to different players or to swap the picture during the game.

## Registering and removing
Register with `Entity.AddMapLayer(Layer)`. Whichever entity you call it on, the layer goes to one place, the simulation entity. The map therefore stays even if you delete that entity; call `RemoveMapLayer`, from any entity, to clean up (v44.00).

Registering returns an error when

- the entity is not in the world yet
- the same `map_layer` is already registered

All registered maps are discarded when the round ends. If you register only once, the original map returns from the second round on, so register at the start of every round.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4400}
# Adds a `map_layer` to the simulation entity. Registered layers are dropped when the round ends, add them again for the next round. Returns an error if the layer is already registered or the entity is not in a world.
(Entity:entity).AddMapLayer<native><public>(Layer:map_layer(has_map_member_info)):result(void, add_map_layer_error)

@available {MinUploadedAtFNVersion := 4400}
# Removes a `map_layer` from the simulation entity. Returns an error if the layer is not registered.
(Entity:entity).RemoveMapLayer<native><public>(Layer:map_layer(has_map_member_info)):result(void, remove_map_layer_error)

@available {MinUploadedAtFNVersion := 4400}
# Returns the registered map layers on the simulation entity. They are the live layers, only the concrete `member_info` is erased.
(Entity:entity).GetMapLayers<native><public>()<reads>:[]map_layer(has_map_member_info)
```

## Functions
| Function | Description |
| --- | --- |
| `AddMapLayer` (extension) | Registers a map. Returns an error if it cannot. |
| `RemoveMapLayer` (extension) | Removes a map. Returns an error if it was not registered. |
| `GetMapLayers` (extension) | Returns all registered maps. |

## Related
- [Map Verse API (complete samples)](../../../uefn/03_UI_Presentation/MapVerseApi.md)
