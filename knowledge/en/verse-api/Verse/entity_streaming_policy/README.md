# entity_streaming_policy

> Summary: An enum for when an `entity` is loaded for a player.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## How to use it
On a large island, distant things are left unloaded to save work. `Spatial` takes part in that and loads by location. `NonSpatial` does not depend on location, and `Persistent` stays loaded at all times.

No function or field takes this value, so it cannot be set from Verse (v44.10).

## Declaration
```verse
# Entity client streaming modes
entity_streaming_policy<native><public> := enum:
    # Entity will be spatially loaded.
    Spatial
    # Entity will be non-spatially loaded.
    NonSpatial
    # Entity will be always loaded.
    Persistent
```

## Values
| Value | Meaning |
| --- | --- |
| `Spatial` | Loaded by location |
| `NonSpatial` | Loaded without regard to location |
| `Persistent` | Always loaded |

## Related
- [children_streaming_policy](../children_streaming_policy/README.md)
