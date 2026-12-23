# Map (module-level functions and values)

> Summary: Map (module-level functions and values)
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/UI/Map`

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddMapLayer](AddMapLayer.md) | Adds a `map_layer` to the simulation entity. Registered layers are dropped when the round ends, add them again for the n |
| [RemoveMapLayer](RemoveMapLayer.md) | Removes a `map_layer` from the simulation entity. Returns an error if the layer is not registered. |
| [GetMapLayers](GetMapLayers.md) | Returns the registered map layers on the simulation entity. They are the live layers, only the concrete `member_info` is |

## Behavior in the editor
- Partially verified (v44.00, in the editor): the list of registration, priority, value limits and appearance is summarized → MapLayer.
