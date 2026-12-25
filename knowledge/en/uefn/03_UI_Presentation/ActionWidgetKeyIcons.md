# Showing Key Icons with ActionWidget

> Summary: To show a key/button icon such as "Press E to open" in UI, pass an input action to the UMG ActionWidget instead of writing a fixed character. The icon follows the platform and key remapping. The icon appears only while a Mapping that contains the input action is active for that player, so icons vanishing while a menu is open is not a bug.
> Applies to: UEFN v43.00

## Problem / Background
- Fixed characters such as "E" or "R", and text from HUD message devices, do not follow keyboard, gamepad or remapping.
- All ActionWidget icons can suddenly disappear.

## Solution

### 1. Pass a real input action to an ActionWidget
- Only the UMG ActionWidget can show the correct icon per platform and after remapping.
- MCP can write only `displayType` and `enhancedInputAction`. Do not change `inputActions` / `designTimeKey`, even for preview purposes (changing them causes a validation error).
- ActionWidget has no setting that removes only the frame around the key.

### 2. When the icon is shown
- It is shown **only while a Mapping that contains that input action is active for that player**. As of v43.00 there is no setting to show it without an assignment.
- With input mode All (while a menu is open), character-control Mappings are treated as inactive, so gameplay icons are hidden automatically. Mappings for UI actions (`IA_UI_*`) are inactive by default, so icons inside the menu do not appear either. Add `MenuNavigationMapping` ([Input While a Menu Is Shown](MenuInputMapping.md)).
- Icons are not shown on touch devices. There, hide the ActionWidget and the frame image with Visibility, and use separate guidance text for touch ([UI and input for touch devices](TouchInputUI.md)).

### 3. What Verse cannot tell you
- The current key assignment cannot be read from Verse. If you add a text hint, write the default key by hand.
- As of v44.00, the actions in `HotbarMapping` cannot be named from Verse code. It contains `IA_CustomHotbarSlot1` to `8` (Shift+1 to 8 / RB + D-pad and right buttons). Putting the eight assets into an `@editable` `[]input_action(logic)` builds, and the values are saved.

### 4. Side effect
- A WBP generates two Verse classes, `<name>` and `<name>_entity`; 3D UMG uses the `_entity` one. Before using a WBP that has an event-type Verse field as 3D UMG, check the Assets digest for `_entity` (see "Differences in v44.10" in [Building a Widget Blueprint (UMG) through MCP: procedure and pitfalls](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)). Keep speech bubbles placed in the world display-only, without button events.

## Anti-patterns
- Writing "Press E to open" as text (wrong information for gamepad and remapped users).
- Treating icons vanishing during a menu as a bug and editing `designTimeKey`.

## Related
- [Input While a Menu Is Shown](MenuInputMapping.md)
- [UI and input for touch devices](TouchInputUI.md)
- [World-space widgets](WorldSpaceWidgets.md)
