# equip_item_result

> Summary: Tells you which item was equipped. It arrives on `EquipItemEvent` of an inventory.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Use it to learn, in one place, about anything the owner switches to. Wait on the player's weapon hotbar and you can change the on-screen description to match the drawn weapon.

```verse
OnEquipped(Result:equip_item_result):void =
    if (Rank := Result.Item.GetComponent[rarity_component]):
        ShowRarity(Rank.Rarity)
```

To watch one particular item, `ChangeEquippedEvent` on the item ([change_equipped_result](../change_equipped_result/README.md)) is simpler. `Equip` does not return this type; its result only says whether it succeeded.

## Declaration
```verse
equip_item_result<native><public> := class<epic_internal>:
    Item<native><public>:entity
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Item` | `entity` | The entity that was equipped. |

## Related
- [inventory_component](../inventory_component/README.md)
