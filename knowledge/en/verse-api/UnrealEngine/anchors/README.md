# anchors

> Summary: The anchors of a `widget` determine its the position and sizing relative to its parent. `anchor`s range from `(0.0, 0.0)` (left, top) to `(1.0, 1.0)` (right, bottom).
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Temporary/UI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# The anchors of a `widget` determine its the position and sizing relative to its parent.
# `anchor`s range from `(0.0, 0.0)` (left, top) to `(1.0, 1.0)` (right, bottom).
anchors<native><public> := struct<concrete><computes>:
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Minimum` | `Minimum<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | Holds the minimum anchors, (left, top). The valid range is between `0.0` and `1.0`. |
| `Maximum` | `Maximum<native><public>:(/UnrealEngine.com/Temporary/UI:)vector2 = external {}` | Holds the maximum anchors, (right, bottom). The valid range is between `0.0` and `1.0`. |
