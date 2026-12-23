# Building a Widget Blueprint (UMG) through MCP: procedure and pitfalls

> Summary: The standard procedure for adding Verse fields, bindings and button events to a WBP through MCP (UMGToolSet / VerseFieldsToolset / MVVMToolset), and what to watch for so you do not break it. Use it when having an AI build UI that uses UMG from Verse.
> Applies to: UEFN v43.12 ("Differences in v44.10" was checked against the tool list and digest) | Confidence: Partially verified (each section carries its own marker; mostly editor observation, and pressing buttons on a device has not been checked)

## Problem / Background
- Adding a Verse field through MCP did not show up in the digest so the Verse build failed with 3506, and fields disappeared after a restart, repeatedly.
- BP-derived widgets (such as `UEFN_TextBlock`) cannot be added directly.
- The argument values of a view event (button -> Verse event) cannot be written from MCP.
- Even with `CompileWidgetBlueprint` true and 0 `BuildAll` diagnostics, validation at session start (on save) can fail with an "invalid property override".

## Solution

### 1. The standard procedure for adding a Verse field
1. Before starting, confirm the WBP's `is_dirty` is false (so you do not pull in the user's unsaved changes). Back up the `.uasset` if needed.
2. `AddVerseField`
3. (If adding widgets) `AddWidget` -> `ReplaceWidgetWithTemplate` if needed
4. `BindWidgetPropertyToVerseField` / `CreateViewBinding`
5. `UMGToolSet.CompileWidgetBlueprint`
6. `save_assets` -> `is_dirty` false -> no AssetCheck errors
7. `VerseToolset.BuildAll` (empty array)
8. Check directly that the new field appears in the project's Verse digest (`<Proj>-Assets.digest.verse`)
- **A WBP newly created through MCP** must be opened once with `EditorAppToolset.OpenEditorForAsset`, then Compile -> save -> BuildAll, otherwise the field disappears after a restart and 3506 appears (details in 8).
- The observation on v43.00 "AddVerseField succeeds but is not exposed" was a misreading: BuildAll had not been run so the digest was stale. If you run BuildAll after Compile, the digest reflects it. Existing WBPs need only the procedure above; only newly created WBPs need extra steps (Unverified: there is no record of the version or the method used to check; treated the same as in UMGAuthoringViaMCP in 03).
- Widget names and Verse field names share a namespace. Do not collide them.
- **A `message`-typed field stays empty even if you pass a defaultValue with `AddVerseField` / `EditVerseField`** (empty in `ListVerseFields`; partially verified, v43.00). Assume default text cannot be set through MCP: write it directly into the TextBlock's Text (if it differs per placement, duplicate the WBP and bake it in -> section 5 of [03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md)), or have a human enter it in the editor. Writing it from Verse at runtime once made the field vanish from the type after reopening on v43.00 and gave 3506 (section 8 of [03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md)).

### 2. Workarounds for adding widgets
- BP-derived widgets such as `UEFN_TextBlock` cannot be used with `AddWidget` -> place a `/Script/UMG.Image`, then `ReplaceWidgetWithTemplate(UEFN_TextBlock_C)` -> `RenameWidget(newDisplayName)`.
- The class path of `UEFN_TextBlock` is `/Game/Valkyrie/UMG/UEFN_TextBlock.UEFN_TextBlock_C`. It appears in neither `UMGToolSet.ListWidgetClasses` nor `AssetToolset.FindAssets`, so pass this path directly (partially verified, v43.00).
- Write panel slot padding directly on the slot object (such as `WidgetTree.Content.StackBoxSlot_0`), not on the widget's `slot.padding` (partially verified, v43.00).
- SizeBox `WidthOverride` / `HeightOverride` (and `bOverride_*`, Min/MaxDesired*) are rejected by the allow list in `ObjectToolset.SetProperties`. Sending Min/MaxDesired* returns "`'minDesiredWidth' is disabled by its EditCondition (bOverride_MinDesiredWidth)`" (and the `bOverride_*` that would enable it cannot be written either). Python `set_editor_property("b_override_width_override", ...)` also failed because the property was not found. UEFN Python `SizeBox.set_width_override()` / `set_height_override()` works (partially verified, v43.00).

```python
# Fragment: set a SizeBox's width and height from UEFN Python (`size_box` is an already-obtained SizeBox; rejected by MCP SetProperties)
import unreal

def set_size_box(size_box, width, height):
    size_box.set_width_override(width)
    size_box.set_height_override(height)
```

- `/Script/UMG.TextBlock` and `CommonTextBlock` are rejected by `AddWidget` as "excluded by the class filter". Place text with the `UEFN_TextBlock` workaround above (partially verified, v43.00).
- Write an Image's `ColorAndOpacity` as a plain LinearColor (`{"r":1,"g":1,"b":1,"a":0.75}`). Wrapping it in `SpecifiedColor` is rejected. For a canvas slot, writing `Anchors` (Minimum / Maximum), `Offsets` (px from the anchor) and `Alignment` together in `LayoutData` lets you build a HUD pinned to a screen corner (partially verified, v43.00).
- HorizontalBox does not appear in `ListWidgetClasses` -> use `StackBox` (Orient_Horizontal).
- `ReplaceWidgetWithTemplate` between buttons derived from the common button class can replace while keeping name, slot, view events (including ones with arguments), bindings and focus references. Even when the tool returns an error from a warning in parent handling, the replacement is complete -> read it back to confirm. Replacing with Custom Button requires rebuilding the wiring.
- Order matters: "replace -> wrap in SizeBox". The reverse order hit a temporary object and broke the tree. If broken, discard unsaved changes with `AssetTools.reload_asset`.
- Looks: a slanted band uses the Image's shear; italic-looking text uses skewAmount.
- `MoveWidget` (reordering) recreates the slot and can lose position and size. A `SizeBox` width or a `Spacer` can be rejected by the project's class restrictions or the MCP allow list; in one case the width was made with a transparent Image. As of v43.12 there is no Retainer Box in UEFN's UMG (checked with `ListWidgetClasses`).

### 3. Bindings
- For a binding with conversion, `conversionName` is the class name for a K2Node and only the function name for a function (example `MVVMK2Node_MakeBrushFromSoftTexture`). With a full path it is created without conversion. Texture -> Brush needs no pin input with this K2Node.
- `conversionName` of `CreateViewBinding` cannot be omitted (required parameter). For a direct connection with no conversion pass `""` (message -> TextBlock.Text was created this way; partially verified, v43.00).
- Calling `CreateViewBinding` again for the same binding, meaning to recreate it, **creates a duplicate (2 bindings)** (it still compiles). A script that may re-run should first search for the same destination with `ListWidgetViewBindings` and remove it with `RemoveWidgetViewBinding`.
- For a binding with conversion, `sourcePath` in `ListWidgetViewBindings` looks empty but it is not broken (the source is in `savedPins`). Do not recreate it.
- Pins of conversion functions (the inverted `FalseVisibility` and so on) cannot be written -> prepare an already-inverted bool field on the Verse side.
- Connecting a colour field to `ColorAndOpacity` fails because there is a getter and no path can be built. If you delete the field after connecting, the connection stays and compilation fails, so remove it with `RemoveWidgetViewBinding`. Only `message` fields appear on the UI entity (float fields do not), so make flicker by "emptying the text". A slot position cannot be bound from a Verse field, so for a touch margin, "push things out by the StackBox order by inserting and removing a transparent filler".

### 4. Button -> Verse event (view event)
- Wiring an event without arguments: `AddVerseField(type:"event")` -> `MVVMToolset.CreateViewEventBinding(eventContext=<button>, eventPropertyPath="OnButtonBaseClicked" (Custom Button is "OnButtonClicked"), destinationContext=null, destinationPropertyPath=<the event field name itself>)` -> Compile.
- After creating, read `destinationPath` and confirm `bindingKind = Function` / `SelfContext` / `memberName = <event name>` (the same form as wiring in the editor). In observations on v43.10 and later, several WBPs had this form and passed Compile and validation on save.
- One whose destination became a Property (`VerseFieldInternalVariable_<name>`) gives "could not generate the event" and the button does not react. The failure on v43.00 was when the internal variable name was passed as the destination. `destinationPath` cannot be fixed with `set_properties` ("could not be set"), so remove it from `MVVMBlueprintView_0.events` and recreate (5 below). It was not isolated whether the v43.00 failure was due to differing arguments or a UEFN-side fix.
- Unverified: pressing the button in a session and the event arriving has not been confirmed. Press the first one on a device to check, and if it fails switch to the duplication method below.
- **Argument values (defaultString in savedPins) cannot be written from MCP** ("could not be set"). For wiring with arguments, duplicating a WBP a human wired with `AssetTools.duplicate` carries over the view events and pin values, and they follow `RenameWidget` / `EditVerseField` by GUID.
- A design that bundles the button number into one int argument of the event (`ButtonEvent(N)`) works well with the duplication method.
- Event-typed fields cannot be renamed.
- Read existing wiring from `events` of `...MVVMBlueprintView_0` with `get_properties(["eventPath","destinationPath","savedPins"])` (`ListWidgetViewEvents` is a list of candidates that can be wired, not existing wiring).
- Using `UserWidget.PlaySound` as a Condition destination gives "could not generate the condition" at compile. Play sound effects with an Audio Player. An int change right after adding a Condition may not be picked up, so wait 0.1 seconds before raising the value.

### 5. Deleting
- If a view event remains after deleting a widget, compilation fails -> write back `MVVMBlueprintView_0.events` with only the ones to keep using `ObjectTools.set_properties`. Use `RemoveWidgetViewBinding` for bindings and `RemoveVerseField` for fields.
- **`RemoveVerseField` does not remove the View Binding of that field.** If it remains, WBP compilation fails with "property path ... None is invalid". Search with `MVVMToolset.ListWidgetViewBindings` before and after removing the field, and remove with `RemoveWidgetViewBinding` (partially verified, v43.00).
- For parts whose wiring you do not want to break, move them to a Collapsed holding panel instead of deleting.

### 6. Property overrides that fail only in validation
- Known forbidden overrides: ActionWidget `DesignTimeKey` / `InputActions`, UniformGridPanel `MinDesiredSlotWidth/Height`, common-button-derived button `OverrideDefaultHeight` / `ButtonHeight`.
- Fix: return them to defaults with `ObjectTools.reset_properties`, and get the size from a SizeBox, padding and Canvas slots (padding is not subject to validation).
- Include session start (validation on save) in the definition of done.
- As a precursor to validation failure: when the build error is "new member of the widget not found", the build may have run with the old definition before the new version of the widget was loaded (a later build succeeded). Check the build time and the log.

### 7. UMG elements MCP cannot handle
- Tracks and keys of UMG animations (Render Transform keys cannot even be read). Unverified (may have changed after v43; the Sequencer Toolset was added)
- Getting an image of a WBP: `CaptureAssetImage` does not support WBPs. Passing a WBP to `SemanticSearchToolset.RenderToolset.RenderAsset` returns an image (measured on v43.x; [McpCapabilityMatrix](McpCapabilityMatrix.md), [03_UI_Presentation/UMGAuthoringViaMCP](../03_UI_Presentation/UMGAuthoringViaMCP.md)). For things other than WBPs, such as the designer screen, use window capture ([VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)). Behavior on v44.00 is Unverified

### 8. WBPs created through MCP and Verse fields (procedure that recovered on v43.10-v43.12)
- **For a WBP created through MCP, `VerseClassFields` is not written into the `.uasset` unless you open it in the editor, compile and re-save.** The build passes then because of the class information in editor memory, but the `.uasset` has no `VerseClassSettings` / `VerseClassFields`. After restarting UEFN, the startup compile failed with `3506 Unknown member <field> in <WBP>`, the level loaded with the Verse class still a placeholder, and UEFN crashed with `Serial size mismatch` on a different entity. A compile is not treated as "unsaved" and is not a save target.
  - Recovery: temporarily move the Verse files that reference it out of the project -> start UEFN -> open the WBP and compile -> `EditorAssetLibrary.save_asset(path, only_if_is_dirty=False)` -> confirm `VerseClassFields` is in the `.uasset` -> put the files back and BuildAll. If the previous BuildAll failed with `3594` (`<internal>` on a struct field) and showed `Rollback failed`, first turn the struct into a class.
  - Prevention: right after creating a WBP through MCP, open, compile and save it (before adding Verse references).

```python
# Fragment: recovery: force-save a WBP that was opened and compiled, even with no changes (editor Python)
import unreal

path = "/Game/MyProject/UI/WBP_Example"  # replace with your own WBP path
unreal.EditorAssetLibrary.save_asset(path, only_if_is_dirty=False)
```

`EditorAssetLibrary` is an old library and is listed as deprecated in [UnrealPythonEditorAutomationApis](UnrealPythonEditorAutomationApis.md). It is used here in the form that was confirmed in UEFN.

- **Changing WBP class defaults** (`bIsFocusable` / `desiredFocusWidget` and so on): set them with `ObjectToolset.SetProperties(<WBP>.Default__<WBP>_C)`, then Compile -> save.
- **When adding a Verse field, new fields of types such as `color` / `material` need an initial value where the widget is constructed** (otherwise 3600 on the construction side). If you make an icon a texture parameter of a material, circular clipping can also be done on the material side.

## Differences in v44.10 (Partially verified (v44.10): tool list and digest)
- Tools for creating and editing WBPs are split across `WidgetBlueprintEditorSubsystem`, `VerseFieldsToolset`, `MVVMToolset` and `WidgetStaticAnalysisToolset` (read only). Check the `UMGToolSet` names in the steps above with `list_toolsets` each time and read them accordingly.
- Arguments that take a folder (folderPath and so on) need the content root named by GUID, not the project name. With the project name an empty array is returned without an error.
- A WBP generates two Verse classes, `<name>` and `<name>_entity`. The v43 record that "a WBP with an event-typed field gets no `_entity`" does not always hold (some WBPs have events and an `_entity`). Check the Assets digest before using them.
- As of v44.10 there is no Scene Graph UI component in the public digest. Show screens with a WBP and `player_ui.AddWidget` (ZOrder, InputMode).

## Anti-patterns
- Referencing a new field from Verse without running BuildAll or checking the digest.
- Judging a binding with conversion as broken because "sourcePath is empty" and recreating it.
- Wrapping in a SizeBox before ReplaceWidgetWithTemplate.
- Calling the UI work done just because Compile and BuildAll passed.
- Removing a field with only `RemoveVerseField` and leaving its View Binding.

## Related
- [03_UI_Presentation/UMGVerseFieldBinding](../03_UI_Presentation/UMGVerseFieldBinding.md), [03_UI_Presentation/WorldSpaceWidgets](../03_UI_Presentation/WorldSpaceWidgets.md), [VisualReviewWithMcpCapture](VisualReviewWithMcpCapture.md)
