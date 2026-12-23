# fort_weighted_target_entity

> Summary: A target entity paired with the weight it contributes to a framing calculation.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A target entity paired with the weight it contributes to a framing calculation.
fort_weighted_target_entity<native><public> := struct<concrete>:
    @editable
    Entity<native><public>:entity = external {}

    @editable
    Weight<native><public>:float = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Entity` `@editable` | `Entity<native><public>:entity = external {}` |  |
| `Weight` `@editable` | `Weight<native><public>:float = external {}` |  |
