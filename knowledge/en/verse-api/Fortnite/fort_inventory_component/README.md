# fort_inventory_component

> Summary: `fort_inventory_component` is a shared class for all Fortnite inventories, with appropriate default UI and behavior. The HUD when using the BR Style Inventory Configuration will only be shown when using the default configuration. If new inventories are added you will need to create your own custom HUD using Verse UI.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Itemization`

## Declaration
```verse
# `fort_inventory_component` is a shared class for all Fortnite inventories, with appropriate default UI and behavior. The HUD when using the BR Style Inventory Configuration will only be shown when using the default configuration. If new inventories are added you will need to create your own custom HUD using Verse UI.
fort_inventory_component<native><public> := class<epic_internal>(inventory_component):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetMaxSlots](GetMaxSlots.md) | Returns the total number of slots in this inventory. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
