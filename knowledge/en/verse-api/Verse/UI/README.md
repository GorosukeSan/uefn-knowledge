# UI (module-level functions and values)

> Summary: Input mappings and actions for menus: `MenuNavigationMapping` (next or previous tab and page, back), `InventoryMenuMapping` (use, inspect, sort, drop), plus ones for crafting, maps and touch.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Input/UI`

## Values
| Name | Declaration | Description (digest) |
| --- | --- | --- |
| `MenuNavigationMapping` | `MenuNavigationMapping<public>:input_mapping = external {}` | MenuNavigationMapping includes the following actions with default key bindings: * NextTab: E/Gamepad Right Shoulder * PreviousTab: Q/Gamepad Left Shoulder * NextPage: C/Gamepad Right Trigger * PreviousPage: Z/Gamepad Left Trigger * Back: Escape/Gamepad Back Button |
| `NextTab` | `NextTab<public>:input_action(logic) = external {}` |  |
| `PreviousTab` | `PreviousTab<public>:input_action(logic) = external {}` |  |
| `NextPage` | `NextPage<public>:input_action(logic) = external {}` |  |
| `PreviousPage` | `PreviousPage<public>:input_action(logic) = external {}` |  |
| `Back` | `Back<public>:input_action(logic) = external {}` |  |
| `InventoryMenuMapping` | `InventoryMenuMapping<public>:input_mapping = external {}` | InventoryMenuMapping includes the following actions with default key bindings: * Use: F/Gamepad Face Button Top * Inspect: I/Gamepad Face Button Left * Sort: V/Gamepad Right Thumbstick Button * Drop: X/Gamepad Left Thumbstick Button |
| `Use` | `Use<public>:input_action(logic) = external {}` |  |
| `Inspect` | `Inspect<public>:input_action(logic) = external {}` |  |
| `Sort` | `Sort<public>:input_action(logic) = external {}` |  |
| `Drop` | `Drop<public>:input_action(logic) = external {}` |  |
| `CraftingMenuMapping` | `CraftingMenuMapping<public>:input_mapping = external {}` | CraftingMenuMapping includes the following actions with default key bindings: * Craft: F/Gamepad Face Button Top * Inspect: I/Gamepad Face Button Left * Favorite: V/Gamepad Right Thumbstick Button * Scrap: X/Gamepad Left Thumbstick Button |
| `Craft` | `Craft<public>:input_action(logic) = external {}` |  |
| `Favorite` | `Favorite<public>:input_action(logic) = external {}` |  |
| `Scrap` | `Scrap<public>:input_action(logic) = external {}` |  |
| `MapMenuMapping` | `MapMenuMapping<public>:input_mapping = external {}` | MapMenuMapping includes the following actions with default key bindings: * Track: F/Gamepad Face Button Top * PlaceMarker: P/Gamepad Face Button Left * Reset: R/Gamepad Left Thumbstick Button * ToggleView: V/Gamepad Right Thumbstick Button * ZoomIn: Z/Gamepad Left Trigger * ZoomOut: X/Gamepad Right Trigger |
| `Track` | `Track<public>:input_action(logic) = external {}` |  |
| `Reset` | `Reset<public>:input_action(logic) = external {}` |  |
| `PlaceMarker` | `PlaceMarker<public>:input_action(logic) = external {}` |  |
| `ToggleView` | `ToggleView<public>:input_action(logic) = external {}` |  |
| `ZoomIn` | `ZoomIn<public>:input_action(logic) = external {}` |  |
| `ZoomOut` | `ZoomOut<public>:input_action(logic) = external {}` |  |
| `TouchMapping` | `TouchMapping<public>:input_mapping = external {}` |  |
| `PointerSelect` | `PointerSelect<public>:input_action((/Verse.org/SpatialMath:)vector3) = external {}` |  |
| `PointerZoom` | `PointerZoom<public>:input_action((/Verse.org/SpatialMath:)vector3) = external {}` |  |
| `PointerRotate` | `PointerRotate<public>:input_action((/Verse.org/SpatialMath:)vector3) = external {}` |  |
