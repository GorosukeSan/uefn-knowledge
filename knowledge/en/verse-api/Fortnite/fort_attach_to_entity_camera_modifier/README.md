# fort_attach_to_entity_camera_modifier

> Summary: Camera modifier that attaches the camera to a target entity.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/SceneGraphCameras`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Camera modifier that attaches the camera to a target entity.
fort_attach_to_entity_camera_modifier<native><public> := class<concrete>(camera_modifier):
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `TargetEntity` `@editable` | `var TargetEntity<native><public>:entity = external {}` | Entity to attach to. |
| `ShouldFollowTranslation` `@editable` | `var ShouldFollowTranslation<native><public>:logic = external {}` | Modify the render location to attach to the target's location? |
| `ShouldFollowOrientation` `@editable` | `var ShouldFollowOrientation<native><public>:logic = external {}` | Modify the render rotation to attach to the target's rotation? |
