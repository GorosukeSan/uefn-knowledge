# raptor_mesh_component

> Summary: raptor_mesh_component
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
raptor_mesh_component<public> := class<final><epic_internal>(mesh_component):
    @editable
    var ML_JungleRaptor_Dinosaur<public>:material = external {}

    @editable
    var ML_JungleRaptor_Dinosaur_eye<public>:material = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ML_JungleRaptor_Dinosaur` `@editable` | `var ML_JungleRaptor_Dinosaur<public>:material = external {}` |  |
| `ML_JungleRaptor_Dinosaur_eye` `@editable` | `var ML_JungleRaptor_Dinosaur_eye<public>:material = external {}` |  |

## Notes
- Cannot be used from user code because of `<epic_internal>`. Experimental feature.
