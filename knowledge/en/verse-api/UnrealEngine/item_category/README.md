# item_category

> Summary: item_category is used to classify items.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# item_category is used to classify items.
item_category<native><public> := class<castable><concrete><unique><allocates>:
```

## Behavior in the editor
- v44.00: `Make 2 derivations of item_category and compare with = (<unique>) and casting` → `sameClassEqual=f selfEqual=t castB=f castBase=t`
