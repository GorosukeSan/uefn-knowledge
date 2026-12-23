# UMG Verse fields and View Binding (linking a WBP with Verse data)

> Summary: Conventions for giving a Widget Blueprint (WBP) Verse fields and reflecting them in the look with View Binding. Covers defaults (error 3600 without one), switching visibility (bool -> Visibility gives false = Collapsed), icons, empty grid slots, handling events, and the problems of fields disappearing after reopening or only the cook giving 3506, and their remedies.
> Applies to: UEFN v43.12 | Confidence: Partially verified (marked per item)

## Problem / Background
- If a WBP Verse field has no default, creating `W_X{}` in Verse gives error 3600 at that moment.
- A texture-type field cannot be returned to "unset".
- The automatic bool -> Visibility conversion gives false = **Collapsed (size 0)** and true = **Visible**. This causes layout breakage and click stealing.

## Solution

### 1. Use a WBP directly as a Verse class
- A WBP exposed to Verse is generated as a Verse class. You can write initialization, rewriting and event waiting directly.
- For events with several choices, convert to an enum / int with race.

```verse
# fragment: W_ExampleMenu is a type derived from a WBP so it cannot be type-checked. edit_choice is your own enum (TakePhoto / Close).
# Write it right after AddWidget inside a <suspends> function (the caller is a spawn or a suspends context)
Root := W_ExampleMenu{Title := TitleText, ShowHint := true}
set Root.Thumbnail = NewTexture            # write the field directly
Choice := race:
    block:
        Root.TakePhotoClicked.Await()
        edit_choice.TakePhoto
    block:
        Root.CloseClicked.Await()
        edit_choice.Close
```

#### Example: receive button events in a function

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

edit_choice := enum:
    TakePhoto
    Close

# Take the WBP's button events as arguments. Call as AwaitChoice(Root.TakePhotoClicked, Root.CloseClicked)
AwaitChoice(TakePhotoClicked:event(tuple()), CloseClicked:event(tuple()))<suspends>:edit_choice =
    race:
        block:
            TakePhotoClicked.Await()
            edit_choice.TakePhoto
        block:
            CloseClicked.Await()
            edit_choice.Close

# For numbered buttons, take whichever comes first: the real click or a number passed from outside
AwaitSlot(Clicked:event(tuple(int)), Injected:event(int))<suspends>:int =
    race:
        block:
            Pressed := Clicked.Await()
            Pressed(0)
        Injected.Await()
```

To avoid depending on the WBP type, these take only the events as arguments. `AwaitChoice` returns the pressed button as an enum, and `AwaitSlot` is for the numbered buttons covered in 9. Call both from a suspends context.

### 2. Always give fields a default
- For string / message and the like, either provide a value at creation (`W_ExampleMenu{SelectedId := ""}`) or set a default on the WBP side. Without one, error 3600.
- A texture type requires a default. If you put it in on the editor side with MCP's `EditVerseField(newDefaultValue)` and so on, no initialization is needed on the Verse side.

### 3. Show and hide with a logic field -> Visibility binding
- Do not hide by emptying the text. Put the text in once as a fixed value, and bind `ShowX:logic` to Visibility with `Conv_BoolToSlateVisibility`.
- A slot with no icon cannot have its texture emptied, so leave the previous value and hide it with `Slot<N>HasIcon = false`.
- When hiding a button, bind the same field not only to the button but also to the Visibility of the background and text (prevents the accident of only the background remaining).

```verse
# fragment: the Verse side only rewrites the logic field. The Visibility binding is on the WBP side
set Root.ShowHint = false
```

### 4. Avoid the side effects of bool -> Visibility
- **Grid breakage**: a UniformGridPanel recounts rows and columns excluding Collapsed children. Collapsing empty slots stretches the layout.
  - (a) Wrap each card in an always-shown Overlay slot and lay the empty-slot image underneath.
  - (b) Keep empty slots shown, set `RenderOpacity = 0.25` with a float field, and make pressing do nothing (this also keeps pad-focus reachability).
  - The conversion pin that makes false = Hidden cannot be written through MCP.
- **Click stealing**: true gives `Visible`, which overrides a `HitTestInvisible` set on the parent and steals the button's clicks. For decorative images in front of a button, fix Visibility at HitTestInvisible and **switch them with RenderOpacity (0 / 1)**.
- For digit textures, line up Images 0 to 9 and switch them with bools (picking the image is on the WBP side; Verse passes only bools).

### 5. Small techniques for lists and numeric displays
- For a list whose count changes, pass one TextBlock a message built on the Verse side by inserting line breaks and joining. Embed an agent in a localized message for player names; do not use a string.
- Round remaining counts up with `Ceil` so "1 left" does not display as 0.

### 6. The UI outputs only slot numbers; the game side owns the mapping from number to object
- A list-type WBP sends only the slot number with an int-argument event. Its inputs are per-slot Verse fields for name, price, icon and has-icon (`Slot<N>Name` and so on).
- The mapping from number to product is held by an array on the Scene Graph side (entity references). Do not double-manage UI numeric IDs and persistent IDs.
- Unifying button numbers into one event with an int argument (a single event such as `ButtonPressed(N)`) needs only one wire.

### 7. Binding to a nested WBP (Unverified)
- Whether a two-stage binding, parent WBP field -> child WBP Verse field -> child TextBlock, propagates update notifications is unverified. If it does not work, bind the parent's field directly to a part inside the child (though the child's Condition-driven animation cue then needs another means).
- A WBP with an event-type field no longer gets a 3D UMG `_entity` class generated (Unverified: no record of the version or the method used to check). There are also widgets for which `_entity` was generated, so check the digest (see "Differences in v44.10" in [McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)).

### 7b. When a Verse field does not appear in the generated class, open the WBP, then Compile -> save -> BuildAll (Partially verified (v43.00, live session only))
- The procedure for readers is consolidated here (the symptom is in 8). With MCP: `EditorAppToolset.OpenEditorForAsset` -> `UMGToolSet.CompileWidgetBlueprint` -> save -> `VerseToolset.BuildAll`.
- Observation in a v43.00 live session: with this procedure the field appeared in the generated class. It did not appear with only AddVerseField / Compile / save / Build without opening. After reopening the project, it also appeared when the WBP was opened again before building.
- Why the operations in 8 did not restore it while this procedure made it appear is not known (the records are from separate occasions).

### 8. v43.00: Verse fields can disappear from the generated class (Partially verified (v43.00, editor only))
- After reopening the project, the WBP's Verse fields disappeared from the generated Verse classes (both `<WBP name>` and `<WBP name>_entity`), and code that writes the fields gave 3506 (`Unknown member ... in <WBP name>_entity`). In `ListVerseFields` the fields still appeared to remain.
- These operations did not restore it: compiling the WBP, saving, `EditVerseField`, `AddVerseField` of a new field, and reopening in a state where the build passes. A duplicated WBP also gets an `_entity` type, but the fields did not appear.
- The log showed `ClassSuper path '/verse.org/SceneGraph/UI/umg_widget' that is not registered. Nulling out.` every time (it also appeared before reopening; unknown whether it is the cause).
- The procedure to restore it is collected in 7b. The record in this section is the observation that "the operations above did not restore it", and why that differs from the 7b procedure is not known. Policy if a workaround is needed: for text that does not need to change at runtime, do not use a Verse field and write it directly into the WBP (3D UMG signs -> 5 in [WorldSpaceWidgets](WorldSpaceWidgets.md)). For a WBP that uses Verse fields, first check that BuildAll passes after reopening.
- When removing a Verse field, `RemoveVerseField` alone leaves the View Binding and the WBP compile fails with "property path ... None is invalid". Find it with MVVMToolset's `ListWidgetViewBindings` and remove it with `RemoveWidgetViewBinding` ([05_Tooling_AIWorkflow/McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)).

### 9. The event type when pressing a button from outside (MCP, tests) (Build-verified (v43.00))
- UMG button events come in two kinds: `event(tuple())` and `event(tuple(int))`. `event(tuple())` can be `Signal`ed from Verse (a typing matter; this much is build-verified). It goes through the same path as a real click (Unverified: the runtime behavior was not observed).
- As of v43.00, a value of the one-element tuple `tuple(int)` cannot be created in Verse (five ways tried, all impossible). So `event(tuple(int))` cannot be Signaled from Verse.
- To press a numbered button from outside, wait for the earlier of "a real click" and "a number passed from outside" (race), without changing the behavior of normal clicks.

### 10. Only the session cook gives 3506, and a new WBP's fields do not appear in the digest (Partially verified (v43.10, editor only); cause unidentified)
- The editor BuildAll passed, but in the server-side build at session start `Script error 3506: Unknown member '<field>' in '<WBP>'` appeared and became a cook_failure. The fields added through MCP (VerseFieldsToolset) appear not to have been in the .uasset on disk (Unverified: the cause). Re-saving the WBP and confirming the field name was in the .uasset binary before starting the session made it pass.
- For a newly created WBP, the digest class was empty and Verse got Unknown member. Even compiling, saving and editing one item with `EditVerseField` did not write the asset's `VerseClassFields` tag. It was worked around by consolidating the contents into an existing WBP whose fields appear correctly (whether it is the same family as 8 is unverified).
- After recreating a WBP the digest stays old. Temporarily remove the error lines and build to regenerate the digest, then check the names.
- Reloading a WBP could drop the wiring of a button click. Editing a field once in the Verse fields panel -> compile -> save restored it.
- A texture-type field requires a default. Import a small transparent PNG with `TextureToolset.ImportFile` and put it in.

### 11. A WBP created through MCP can break Verse after a restart unless you open it in the editor, compile and re-save (Partially verified (v43.12, live session); reproduced through to the crash and the recovery procedure carried out)
- A continuation of 10, "a new WBP's digest becomes empty". The build passed with the class information in the editor's memory at the time, but the .uasset had no `VerseClassSettings` / `VerseClassFields`. When UEFN was restarted, the startup compile failed with `3506 Unknown member <field> in <WBP>`, the Verse class was loaded as a placeholder when loading the level, and UEFN crashed with a `Serial size mismatch` in another entity. Compiling is not treated as "unsaved", so it is not a save target.
- Recovery: temporarily move the Verse files that reference it out of the project -> start UEFN -> open the WBP and compile -> `EditorAssetLibrary.save_asset(path, only_if_is_dirty=False)` -> confirm that `VerseClassFields` is in the .uasset -> put the files back and BuildAll. If the BuildAll just before failed with `3594` (`<internal>` on a struct field) and showed `Rollback failed`, first change the struct to a class.
- Prevention: when you have created a WBP or added fields through MCP, open the WBP right then, compile -> `save_asset` (`only_if_is_dirty=False`), and finish only after confirming with the strings in the .uasset.

### 12. What each Verse field type is good for (Unverified: public information from around v40.00)
| Type | How to bind |
|---|---|
| logic | Enable or disable a button, or toggle visibility with "To Visibility (Boolean)" (side effects in section 4). In a Condition it compares as true = 1, false = 0 |
| int | Turn into text with "To Text (Integer)". A Condition is evaluated the moment the value changes, so you can play an animation per value ([UMGAnimationTrigger](UMGAnimationTrigger.md)) |
| float | Drive a UI material scalar with "Set Scalar Parameter" (gauges and so on) |
| message | Text. string cannot be used, so build it with `<localizes>` ([UITextLocalization](UITextLocalization.md)) |
| event | Button clicks and so on. It is not a listenable, so wait with `Await` instead of `Subscribe` |
| color / color_alpha | Colors |
| texture | Connect "Set Soft Texture Parameter" to the Image brush and enter the material's texture parameter name. **The ordinary Texture Parameter did not work** |
| material | Put it into an Image with "Make Brush from Soft Material". Write parameters on the Verse side before passing it ([MaterialParametersFromVerse](MaterialParametersFromVerse.md), section 2) |

- Bindings that change material parameters may produce compile warnings (at the time of the public information they worked anyway).
- Round icons: a texture field plus a material that cuts out the shape. Besides making your own ([UMGButtonAndImageTechniques](UMGButtonAndImageTechniques.md), section 6), you can create a material instance of `M_UI_Texture_Mask` under Fortnite, UI, Materials and change Shape.

### 13. Group fields into categories as they grow (Unverified: public information from 2026)
- Add `@editable` to Attributes in the Verse field's edit panel and enter a name in `Category`; the list is then split by category (for example, separate state values from events).

## Anti-patterns
- Adding a string field with no default, giving 3600 at creation.
- Treating "" text as hidden.
- Collapsing empty grid slots.
- Switching decorative images with bool -> Visibility, leaving the buttons below unpressable.
- Removing a Verse field with only `RemoveVerseField` and leaving the View Binding (compilation fails).

## Related
- [UMGAuthoringViaMCP](UMGAuthoringViaMCP.md)
- [UMGHitTestAndLayout](UMGHitTestAndLayout.md)
- [UMGAnimationTrigger](UMGAnimationTrigger.md)
- [WorldSpaceWidgets](WorldSpaceWidgets.md)
- [05_Tooling_AIWorkflow/McpUmgWidgetWorkflow](../05_Tooling_AIWorkflow/McpUmgWidgetWorkflow.md)
