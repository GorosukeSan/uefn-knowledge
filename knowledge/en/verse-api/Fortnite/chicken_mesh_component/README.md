# chicken_mesh_component

> Summary: chicken_mesh_component
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
@experimental
chicken_mesh_component<public> := class<final><epic_internal>(mesh_component):
    @editable
    var Chicken<public>:material = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
- `@experimental`: experimental feature. Cannot be used on published islands

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Chicken` `@editable` | `var Chicken<public>:material = external {}` |  |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
