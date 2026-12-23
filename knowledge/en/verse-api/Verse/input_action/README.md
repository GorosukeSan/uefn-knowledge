# input_action

> Summary: input_action
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Assets`

## Declaration
```verse
input_action<native><public>(t:type) := class<allocates><unique><computes><epic_internal>:
    (/Verse.org/Assets/input_action:)Assets_input_action_Variance<private>():tuple(t) = external {}
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Assets_input_action_Variance](Assets_input_action_Variance.md) |  |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
