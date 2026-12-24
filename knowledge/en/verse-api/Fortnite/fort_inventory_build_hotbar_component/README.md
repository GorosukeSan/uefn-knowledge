# fort_inventory_build_hotbar_component

> Summary: The inventory for the building tools: wall, floor, stairs and roof.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Itemization`

## When to use it
You rarely need to move anything in or out. It starts with four tools in four slots (v44.00).

If you only want to forbid building, look at the building options in the island settings before removing tools. `CanRemoveItem` succeeded for the tools, but none of them counted as equipped, so this inventory could not tell whether the player was building (v44.00).

## Declaration
```verse
# `fort_inventory_build_hotbar_component` is the UEFN inventory for Fortnite build tools.
fort_inventory_build_hotbar_component<native><public> := class<final>(fort_inventory_component):
```

## Related
- [fort_inventory_component (shared notes)](../fort_inventory_component/README.md)
