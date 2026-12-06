# change_max_stack_size_result

> Summary: change_max_stack_size_result
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
change_max_stack_size_result<native><public> := class<epic_internal>:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `StackableComponent` | `StackableComponent<native><public>:stackable_component` |  |
| `PreviousMaxStackSize` | `PreviousMaxStackSize<native><public>:?int` |  |
| `CurrentMaxStackSize` | `CurrentMaxStackSize<native><public>:?int` |  |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
