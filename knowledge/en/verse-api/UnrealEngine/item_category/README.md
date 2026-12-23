# item_category

> Summary: item_category is used to classify items.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Itemization`

## Declaration
```verse
# item_category is used to classify items.
item_category<native><public> := class<castable><concrete><unique><allocates>:
```

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Make 2 derivations of item_category and compare with = (<unique>) and casting` → `sameClassEqual=f selfEqual=t castB=f castBase=t`
