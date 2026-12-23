# entity_streaming_policy

> Summary: Entity client streaming modes
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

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

## Example
```verse
using { /Verse.org/SceneGraph }

Describe(P:entity_streaming_policy):string =
    case (P):
        entity_streaming_policy.Spatial => "spatial"
        entity_streaming_policy.NonSpatial => "non-spatial"
        entity_streaming_policy.Persistent => "persistent"
```
