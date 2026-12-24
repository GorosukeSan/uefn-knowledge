# change_equipped_result

> Summary: Tells you whether an item was drawn or put away. It arrives on `ChangeEquippedEvent` of `item_component`.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Use it for items that glow or speed the player up only while held. One event covers both directions, so branch on `IsItemEquipped`.

```verse
OnChanged(Result:change_equipped_result):void =
    if (Result.IsItemEquipped?):
        StartEffect()
    else:
        StopEffect()
```

## Declaration
```verse
change_equipped_result<native><public> := class<epic_internal>:
    ItemComponent<native><public>:item_component

    IsItemEquipped<native><public>:logic
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ItemComponent` | `item_component` | The item whose state changed. |
| `IsItemEquipped` | `logic` | `true` when equipped, `false` when put away. |

## Related
- [item_component](../item_component/README.md)
