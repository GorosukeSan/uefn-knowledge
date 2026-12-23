# change_inventory_result

> Summary: change_inventory_result
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
change_inventory_result<native><public> := class<epic_internal>:
    ItemComponent<native><public>:item_component

    PreviousInventory<native><public>:?inventory_component

    CurrentInventory<native><public>:?inventory_component
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ItemComponent` | `ItemComponent<native><public>:item_component` |  |
| `PreviousInventory` | `PreviousInventory<native><public>:?inventory_component` |  |
| `CurrentInventory` | `CurrentInventory<native><public>:?inventory_component` |  |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
