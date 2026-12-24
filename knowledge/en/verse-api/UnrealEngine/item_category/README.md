# item_category

> Summary: A type that classifies items. Subclass it to add categories for your own game.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## When to use it
Make categories such as potions, materials or quest items and put them in `Categories` of `item_component`. The categories that Fortnite already has are in [FortniteItemCategories](../../Fortnite/FortniteItemCategories/README.md).

```verse
potion_category := class(item_category){}

IsPotion(Item:item_component)<decides><reads>:void =
    Found := for (Category : Item.Categories, potion_category[Category]):
        Category
    Found.Length > 0
```

## Behavior and notes
Check with a cast, as here, not with `=`. The type is `<unique>`, so two `potion_category{}` values are different things and did not match with `=` (v44.00).

If you keep one value in a constant and use it everywhere, `Find` works too.

## Declaration
```verse
# item_category is used to classify items.
item_category<native><public> := class<castable><concrete><unique><allocates>:
```
