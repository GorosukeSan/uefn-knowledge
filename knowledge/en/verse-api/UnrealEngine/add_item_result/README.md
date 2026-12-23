# add_item_result

> Summary: add_item_result
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
add_item_result<native><public> := class<epic_internal>:
    # Items that were newly added to this inventory as a result of the transaction.
    AddedItems<native><public>:[]entity

    # Items whose stack size changed as a result of the transaction, and the previous stack size value.
    ModifiedItems<native><public>:[]tuple(entity, int)
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AddedItems` | `AddedItems<native><public>:[]entity` | Items that were newly added to this inventory as a result of the transaction. |
| `ModifiedItems` | `ModifiedItems<native><public>:[]tuple(entity, int)` | Items whose stack size changed as a result of the transaction, and the previous stack size value. |

## Notes
- Cannot be used directly from user code because of `<epic_internal>`.
