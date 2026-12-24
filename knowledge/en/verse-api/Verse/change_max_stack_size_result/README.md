# change_max_stack_size_result

> Summary: Tells you that a stack's limit changed.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
It arrives on `ChangeMaxStackSizeEvent` of `stackable_component`. Use it in a display that also shows the limit, like "3 / 10". Both values are `?int`, and `false` means no limit. Do not read it as 0; branch with `if (Max := Result.CurrentMaxStackSize?)`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
change_max_stack_size_result<native><public> := class<epic_internal>:
    StackableComponent<native><public>:stackable_component

    PreviousMaxStackSize<native><public>:?int

    CurrentMaxStackSize<native><public>:?int
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `StackableComponent` | `stackable_component` | The component whose limit changed. |
| `PreviousMaxStackSize` | `?int` | Limit before. `false` means none. |
| `CurrentMaxStackSize` | `?int` | Limit now. `false` means none. |

## Related
- [stackable_component](../stackable_component/README.md)
