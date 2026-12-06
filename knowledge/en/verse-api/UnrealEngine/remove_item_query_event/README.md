# remove_item_query_event

> Summary: Can be used to veto item removal. Sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# Can be used to veto item removal. Sent upwards from the inventory (to its ancestors) and downwards from the item entity (to its children).
remove_item_query_event<native><public> := class<epic_internal>(scene_event):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Item` | `Item<native><public>:item_component` |  |
| `Inventory` | `Inventory<native><public>:inventory_component` |  |
| `Errors` | `var<private> Errors<native><public>:[]remove_item_error = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [AddError](AddError.md) |  |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
