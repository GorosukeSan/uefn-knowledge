# anchors

> Summary: The anchors of a `widget` determine its the position and sizing relative to its parent. `anchor`s range from `(0.0, 0.0)` (left, top) to `(1.0, 1.0)` (right, bottom).
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`

## Declaration
```verse
# The anchors of a `widget` determine its the position and sizing relative to its parent.
# `anchor`s range from `(0.0, 0.0)` (left, top) to `(1.0, 1.0)` (right, bottom).
anchors<native><public> := struct<concrete><computes>:
    # Holds the minimum anchors, (left, top). The valid range is between `0.0` and `1.0`.
    Minimum<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}

    # Holds the maximum anchors, (right, bottom). The valid range is between `0.0` and `1.0`.
    Maximum<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Minimum` | `Minimum<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | Holds the minimum anchors, (left, top). The valid range is between `0.0` and `1.0`. |
| `Maximum` | `Maximum<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | Holds the maximum anchors, (right, bottom). The valid range is between `0.0` and `1.0`. |
