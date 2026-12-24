# FortniteItemCategories (module-level values)

> Summary: Values that classify items. Put them in `Categories` on an `item_component`.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization/FortniteItemCategories`

## When to use it
Use them to give your own item the same categories as Fortnite items.

| Value | Kind |
| --- | --- |
| `WorldItem` | Items for the weapon hotbar |
| `Currency` | Currencies |
| `Trap` | Traps |
| `Ammo` | Ammo |
| `Resource` | Resources |
| `WeaponMelee` | Melee weapons |
| `WeaponRanged` | Ranged weapons |

An item without `WorldItem` enters the weapon hotbar only when no other inventory has room. Give `WorldItem` to tools meant to be held.

## How to use it
You can also check the kind, for example for a door that opens only while the player has a gun.

```verse
IsRanged(Item:item_component)<decides><reads>:void =
    Item.Categories.Find[FortniteItemCategories.WeaponRanged]
```

To add your own classification, subclass [item_category](../../UnrealEngine/item_category/README.md).
