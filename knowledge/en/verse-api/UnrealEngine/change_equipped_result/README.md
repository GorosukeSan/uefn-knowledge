# change_equipped_result

> Summary: change_equipped_result
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
change_equipped_result<native><public> := class<epic_internal>:
    ItemComponent<native><public>:item_component

    IsItemEquipped<native><public>:logic
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ItemComponent` | `ItemComponent<native><public>:item_component` |  |
| `IsItemEquipped` | `IsItemEquipped<native><public>:logic` |  |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
