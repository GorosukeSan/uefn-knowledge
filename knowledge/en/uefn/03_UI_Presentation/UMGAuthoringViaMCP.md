# Authoring a Widget Blueprint via MCP

> Summary: Key points for creating and wiring a Widget Blueprint (WBP) through MCP (UMGToolSet / ObjectTools / VerseFieldsToolset / MVVMToolset and so on). Place BP-derived widgets as an Image and swap, pass `values` of `set_properties` as a JSON string, and put Compile -> save -> BuildAll before writing Verse for a Verse field. For detailed procedures and failure handling, [05_Tooling_AIWorkflow/McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md) is authoritative. This page holds only the minimum to observe during UI implementation.
> Applies to: UEFN v43.12 | Confidence: Partially verified (marked per item)

## Problem / Background
- As of v43.12, MCP's `AddWidget` cannot construct BP-derived widgets (including UEFN_TextBlock).
- Right after adding a Verse field the digest is still old and the Verse side cannot see it (until a BuildAll is done).
- If you pass a value in the wrong form, there is no error and nothing changes.

## Solution

### 1. Place BP-derived widgets as "an Image, then swap"
- Create with `/Script/UMG.Image` or similar, replace it with the target BP (UEFN_TextBlock, a Loud-derived button and so on) with `ReplaceWidgetWithTemplate`, and `RenameWidget(newDisplayName)`.
- Wrap in a SizeBox and the like **after the replacement** (replacing after wrapping applied to a temporary object and broke the tree).
- Even when a tool returns an error because of a parent-handling warning, the replacement may have completed. Read it back to confirm. If you broke it, discard unsaved changes with `AssetTools.reload_asset` to get back.
- Widget names and Verse field names share a namespace. Do not use the same name.
- The class path of `UEFN_TextBlock` is `/Game/Valkyrie/UMG/UEFN_TextBlock.UEFN_TextBlock_C`. It does not appear in ListWidgetClasses or FindAssets, so specify it directly (Partially verified (v43.00, editor only). See 2 in [McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md) for details).

### 2. Setting properties
- Pass `values` of `ObjectTools.set_properties` as a **JSON string**. Passing an object gives no error, returns false and changes nothing.

Correct:
```json
{"values": "{\"bScrollEnabled\": true}"}
```
Wrong (returns false and changes nothing):
```json
{"values": {"bScrollEnabled": true}}
```
- The first (`values` as a JSON string) is the correct form. The second (passing an object as is) returns false and changes nothing.
- Property names are the camelCase that `list_properties` returns.
- The scrolling of `UEFN_TextBlock_C` is `scroll_enabled` in the details panel display, but `bScrollEnabled` in `ObjectToolset.SetProperties` (`ScrollEnabled` is "no such property"). Python's `WidgetBlueprint.widget_tree` cannot be obtained, so write to the refPath `<WBP>:WidgetTree.<widget name>` with ObjectToolset. To clip text to a frame (to scroll it), set both the text and its parent box to Fill (horizontally full) (Partially verified (v43.10, editor only)).
- A brush obtained in Python such as `widget_style.get_editor_property('normal')` is shared by reference. Writing another value to the same style changes them together, so to save the original value, re-fetch the style (Partially verified (v43.10, editor only)).
- When you change the look, also remove the corrections you added for that look. After removing a button's shadow, the margin that had lowered the text by the shadow's amount (top 6 to 12) and the text shadow (2 px) remained, and the text shifted down by about 8.5 px (Verified (v43.10, editor and live session)).

### 3. For Verse fields, put "Compile -> save -> BuildAll" before writing Verse
- The procedure for when a Verse field does not appear in the generated class or digest is consolidated into 7b of [UMGVerseFieldBinding](UMGVerseFieldBinding.md) (open the WBP in the asset editor, then Compile -> save -> BuildAll).
- Observation here (Unverified: no record of the version or the method used to check): after `AddVerseField` on an existing WBP, doing Compile -> save -> **BuildAll** got it reflected in the digest. If you look at the old digest without a BuildAll, it appears that it returned success but was not reflected (failing with 3506). This "misreading" is about a missing BuildAll and is separate from the "open" step in 7b.
- Confirm the field appears in the digest before writing the Verse side.
- A newly created WBP needs extra steps including `OpenEditorForAsset` (1 in [McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)).
- Set a texture-type default with `EditVerseField(newDefaultValue)`.
- A message-type default stays empty even if set from MCP (Partially verified (v43.00, editor only)). For fixed text per placement, duplicate the WBP and write directly into the TextBlock (5 in [WorldSpaceWidgets](WorldSpaceWidgets.md)). In v43.00, after reopening, Verse fields disappeared from the generated class and caused 3506 (8 in [UMGVerseFieldBinding](UMGVerseFieldBinding.md)).
- When removing a Verse field, also remove the View Binding with `ListWidgetViewBindings` / `RemoveWidgetViewBinding` before and after `RemoveVerseField`. If it remains, compilation fails with "property path ... None is invalid" (the wording in a Japanese-language editor, translated) (Partially verified (v43.00, editor only)).

### 4. View Binding / View Event
- A binding with a conversion shows an empty `sourcePath` but is not broken (read `savedPins`).
- Specify the conversion in `conversionName` of `CreateViewBinding`: the class name for a K2Node, the function name for a function. Texture -> Brush is `MVVMK2Node_MakeBrushFromSoftTexture`.
- Button -> Verse event (an event with no arguments): `AddVerseField(type=event)` -> `CreateViewEventBinding(eventPropertyPath="OnButtonBaseClicked" (for a Custom Button use `"OnButtonClicked"`; see 4 in [McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)), destinationContext=null, destinationPropertyPath="<the event's field name itself>")` -> Compile. This gives the same Function form (SelfContext) as when wired in the editor.
  - If you pass the internal variable name `VerseFieldInternalVariable_<name>` as the target, it is treated as a Property and the button does not respond.
  - Unverified: pressing the button on a real device and seeing the event arrive was not checked.
- The argument values of an event with arguments cannot be written from MCP. `AssetTools.duplicate` on an already-wired Widget carries over the view event and pin defaults, and also follows `RenameWidget`.
- Existing wiring can be read from the `events` elements of the BlueprintView with `get_properties(["eventPath","destinationPath","savedPins"])` (`ListWidgetViewEvents` is a list of candidates that can be connected).
- For redoing or removing wiring, see 4 and 5 in [McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md).

### 5. What MCP cannot do (a record from around v43.00; the version is given per item)
- Generating `navigation` per button (no record of the version).
- The conversion pin from bool to Visibility with false = Hidden (a v42 record).
- Editing Widget animation tracks (WidgetAnimationToolset has no Sequencer-related tools; a v42 record).
- `CaptureAssetImage` of a Widget Blueprint (in v43.10 you can turn a WBP into an image with `RenderToolset.RenderAsset`; UMG in [05_Tooling_AIWorkflow/McpCapabilityMatrix](../05_Tooling_AIWorkflow/McpCapabilityMatrix.md)).
- Unverified (it may have changed in v43 or later): v43.00 added a Sequencer toolset, tools that return images and so on. Re-check the remaining items listed above as "cannot".

### 6. Extra quirks when building UMG through MCP (Partially verified (v43.10 to v43.12, editor only))
- `AddWidget` does not accept `UEFN_TextBlock` directly. Add an Image, then `ReplaceWidgetWithTemplate(/Game/Valkyrie/UMG/UEFN_TextBlock.UEFN_TextBlock_C)` -> `RenameWidget`.
- Connecting a color field to `ColorAndOpacity` fails because the path cannot be built (there is a getter). If you delete the field after connecting, the connection remains and compilation does not pass, so remove it with `RemoveWidgetViewBinding`.
- Only message fields appear on a UI entity (float fields do not). Create flicker by "emptying the text". A slot's position cannot be bound with a Verse field, so for touch margins, "show and hide a transparent filler and push with the StackBox layout".
- A WBP created through MCP does not get `VerseClassFields` written into the .uasset unless you open it in the editor, compile and re-save (11 in [UMGVerseFieldBinding](UMGVerseFieldBinding.md)).
- For things that cannot be pressed, drift, or mismatched spelling, see [UMGHitTestAndLayout](UMGHitTestAndLayout.md).

- Unverified: the v44.00 MCP has the SequencerScripting toolsets (`MovieSceneSequenceExtensions`, `MovieSceneTrackExtensions`, `MovieScenePropertyTrackExtensions` and so on), which may also work on widget animations (a kind of MovieSceneSequence). Adding a track to a widget animation and reading it back has not been tried. In v44.10 the widget animation features moved to `WidgetBlueprintEditorSubsystem`.

## Anti-patterns
- Looking only at MCP's success response and starting to write Verse without a BuildAll (a build error because the digest is not updated).
- Passing an internal variable name as the target of `CreateViewEventBinding` (treated as a Property and does not work).
- Passing an object to `set_properties` and overlooking the false.
- Hand-building the wiring of an event with arguments each time (carry it over by duplicating).

## Related
- [05_Tooling_AIWorkflow/McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
