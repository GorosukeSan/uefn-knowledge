# change_max_stack_size_result

> Summary: change_max_stack_size_result
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `StackableComponent` | `StackableComponent<native><public>:stackable_component` |  |
| `PreviousMaxStackSize` | `PreviousMaxStackSize<native><public>:?int` |  |
| `CurrentMaxStackSize` | `CurrentMaxStackSize<native><public>:?int` |  |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.

## Example
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

# 上限が無制限になったら知らせる
Watch(S:stackable_component):cancelable =
    S.ChangeMaxStackSizeEvent.Subscribe(OnChange)

OnChange(R:change_max_stack_size_result):void =
    if (not R.CurrentMaxStackSize?):
        Print("無制限になった")
```
