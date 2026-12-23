# Showing Key Icons with ActionWidget

> Summary: To show a key/button icon such as "Press E to open" in UI, pass an input action to the UMG ActionWidget instead of writing a fixed character. The icon follows the platform and key remapping. The icon appears only while a Mapping that contains the input action is active for that player, so icons vanishing while a menu is open is not a bug. If a square frame appears around the key, set `displayType` to Icon.
> Applies to: UEFN v43.00 | Confidence: Partially verified (records from live sessions; versions are noted per item)

## Problem / Background
- Fixed characters such as "E" or "R", and text from HUD message devices, do not follow keyboard, gamepad or remapping.
- All ActionWidget icons can suddenly disappear.

## Solution

### 1. Pass a real input action to an ActionWidget
- Only the UMG ActionWidget can show the correct icon per platform and after remapping.
- Do not change `inputActions` / `designTimeKey`, even for preview purposes (changing them causes a validation error).

### 2. When the icon is shown
- It is shown **only while a Mapping that contains that input action is active for that player**. As of v43.00 there is no setting to show it without an assignment.
- With input mode All (while a menu is open), character-control Mappings are treated as inactive, so gameplay icons are hidden automatically. Mappings for UI actions (`IA_UI_*`) are inactive by default, so icons inside the menu do not appear either. Add `MenuNavigationMapping` ([MenuInputMapping](MenuInputMapping.md)).
- Icons are not shown on touch devices.

### 3. What Verse cannot tell you
- The current key assignment cannot be read from Verse. If you add a text hint, write the default key by hand.
- As of v43.00, `HotbarMapping` has no action that Verse can detect (`CustomHotbarSlot1` is Shift+1 / RB+D-pad up inside HotbarMapping).

### 4. Side effect
- If a WBP has a Verse field of event type, the `_entity` class for 3D UMG is not generated (Unverified: there is no record of the version or the method used to check. Same as 6 in [WorldSpaceWidgets](WorldSpaceWidgets.md)). Do not give button events to speech bubbles placed in the world. There are also widgets for which `_entity` was generated, so check the digest (see "Differences in v44.10" in [McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)).

### 5. A square frame appears around the key: set `displayType` to Icon (Unverified: judged from pixel analysis; not confirmed in a live session)
- The cause appears to be `displayType` being Text (enum value 0 = default). Every other screen used Icon. ActionWidget has no setting that removes only the frame, and MCP can write only `displayType` and `enhancedInputAction` (changing `designTimeKey` or `inputActions` fails validation). `icon_rim_brush` and similar are NoDrawType with no resource.
- On touch devices, hide the ActionWidget and the frame image with Visibility, and use separate guidance text for touch ([TouchInputUI](TouchInputUI.md)).

## Anti-patterns
- Writing "Press E to open" as text (wrong information for gamepad and remapped users).
- Treating icons vanishing during a menu as a bug and editing `designTimeKey`.

## Related
- [MenuInputMapping](MenuInputMapping.md)
- [TouchInputUI](TouchInputUI.md)
- [WorldSpaceWidgets](WorldSpaceWidgets.md)
