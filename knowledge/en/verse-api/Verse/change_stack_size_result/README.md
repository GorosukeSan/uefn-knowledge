# change_stack_size_result

> Summary: Tells you a stack's count before and after a change.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
It arrives on `ChangeStackSizeEvent` of `stackable_component`. Use it to refresh a counter, or to show "+3" only when the count goes up.

```verse
OnChanged(Result:change_stack_size_result):void =
    Difference := Result.CurrentStackSize - Result.PreviousStackSize
    if (Difference > 0):
        Print("+{Difference}")
```

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
change_stack_size_result<native><public> := class<epic_internal>:
    StackableComponent<native><public>:stackable_component

    PreviousStackSize<native><public>:int

    CurrentStackSize<native><public>:int
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `StackableComponent` | `stackable_component` | The component whose count changed. |
| `PreviousStackSize` | `int` | Count before. |
| `CurrentStackSize` | `int` | Count after. |

## Related
- [stackable_component](../stackable_component/README.md)
