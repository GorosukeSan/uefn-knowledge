# change_stack_size_result

> Summary: change_stack_size_result
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `StackableComponent` | `StackableComponent<native><public>:stackable_component` |  |
| `PreviousStackSize` | `PreviousStackSize<native><public>:int` |  |
| `CurrentStackSize` | `CurrentStackSize<native><public>:int` |  |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# Notify only when the count decreases
Watch(S:stackable_component):cancelable =
    S.ChangeStackSizeEvent.Subscribe(OnChange)

OnChange(R:change_stack_size_result):void =
    if (R.CurrentStackSize < R.PreviousStackSize):
        Print("Decreased: {R.PreviousStackSize} -> {R.CurrentStackSize}")
```
