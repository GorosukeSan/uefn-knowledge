# export_metadata

> Summary: export_metadata
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Diagnostics`

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@attribscope_function
@attribscope_interface
export_metadata<epic_internal> := class<computes>(attribute):
    Category<public>:string

    Key<public>:string

    Value<public>:string
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Category` | `Category<public>:string` |  |
| `Key` | `Key<public>:string` |  |
| `Value` | `Value<public>:string` |  |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
