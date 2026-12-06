# fort_character_pose_modifier

> Summary: Owner poses let an item affect their owner's default animation stance. For example, to make a character hold an item like a torch, or a 2-handed weapon.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
# Owner poses let an item affect their owner's default animation stance.
# For example, to make a character hold an item like a torch, or a 2-handed weapon.
fort_character_pose_modifier<native><public> := class<abstract><epic_internal>:
```

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
