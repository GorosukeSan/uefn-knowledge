# ai_description_attribute

> Summary: ai_description_attribute
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4100}
@attribscope_data
@customattribhandler
ai_description_attribute<public> := class<computes><internal>(attribute):
    Description<public>:string
```

- `@available {MinUploadedAtFNVersion := 4100}` (usable in projects uploaded with v41.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Description` | `Description<public>:string` |  |

## Notes
- Cannot be used from user code because of `<internal>`.
