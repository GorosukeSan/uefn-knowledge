# UI text and localization (message and `<localizes>`)

> Summary: Rules for creating the text (message) shown in the UI, writing editor tooltips, swapping localized images, and running po files and Export Localization. `text_block.SetText` does not accept a string, and a `<localizes>` function with parameters cannot be created inside `<decides>` / `<transacts>` / `option{}`, among others.
> Applies to: UEFN v43.10 | Confidence: Partially verified (marked per item)

## Problem / Background
- `text_block.SetText` and a WBP message field do not accept a `string`.
- A `<localizes>` function with parameters cannot be called in a context that can fail.
- Deleting an image asset that has localized versions also deletes the localized versions.

## Solution

### 1. Convert string -> message with a single `<localizes>` function with a parameter
```verse
# fragment
TextMessage<localizes>(Text:string):message = "{Text}"
Label.SetText(TextMessage("Score: {Score}"))
```
- A message used as a class field default should be a `<localizes>` constant with no parameters.
- Embed an agent in a localized message for a player name; do not convert it to a string.
- Even if you pass a dynamically assembled string to `TextMessage`, its contents are not translated (Unverified: a reading of 5, "text assembled with a `string` does not go into the po"; the behavior through `TextMessage` was not checked). Make text you want translated a `<localizes>` constant with fixed text.

#### When showing it in a text_block

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Fortnite.com/UI }
using { /UnrealEngine.com/Temporary/UI }

TextMessage<localizes>(Text:string):message = "{Text}"

# A component that shows the score in a text_block
score_label_component<public> := class<final_super>(component):
    var Label<public>:text_block = text_block{}

    # Caller: for example a handler for a score-changed event (subscribed in OnBeginSimulation)
    ShowScore<public>(Score:int):void =
        Label.SetText(TextMessage("Score: {Score}"))
```

### 2. A `<localizes>` with parameters cannot be created inside `<decides>` / `<transacts>` / `option{}`
- A message function that takes arguments is treated as no_rollback. It cannot be created inside a `<decides><transacts>` function or inside `option{}`.
- Make a function that returns display content return `?T` instead of being `<decides>`, and **build the text first, outside** the context that can fail.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

shop_item<public> := class:
    Price<public>:int = 0
    IsForSale<public>:logic = false

PriceMessage<localizes>(Price:int):message = "{Price} coins"

# Build the text first, outside the context that can fail (the if condition)
GetPriceLabel<public>(Item:shop_item):?message =
    Msg := PriceMessage(Item.Price)
    if (Item.IsForSale?):
        option{Msg}
    else:
        false

# Caller: updates the price label. Empty when the item is not for sale
price_view<public> := class:
    var Label<public>:?message = false

    Refresh<public>(Item:shop_item):void =
        set Label = GetPriceLabel(Item)
```

#### When falling back to a default message on failure
- If failure is acceptable, return `?message` and empty the display on the display side (the example above). If you want a default sentence shown, return a fixed `<localizes>` constant from the failing side (`else`).

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }

UnknownItemName<localizes>:message = "Unknown item"
ItemName<localizes>(Name:string):message = "{Name}"

# Fall back to a default message when the lookup fails
item_name_view<public> := class:
    Names<public>:[int]string = map{}

    GetItemLabel<public>(Id:int):message =
        if (Name := Names[Id]):
            ItemName(Name)
        else:
            UnknownItemName
```

```verse
# NG: a message with parameters is created inside option{} (it cannot be created in a context that can fail)
GetLabelBad(Price:int):?message =
    option{PriceMessage(Price)}
```

### 3. Align @editable tooltips and categories with localizes constants
- Place a tooltip definition file per system and define the tooltip text and category names as `<localizes>:message`.
- Use two levels, `Categories := array{major, minor}`.
- In tooltips, write units (meters, centimeters, seconds), what 0 means, the default, other related settings, and traps such as "nothing happens if left at the default".
- Always give numbers `MinValue` / `MaxValue` with `@editable_number`.

(type-checked, v44.00)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

CountdownCategory<localizes>:message = "Countdown"
SecondsToolTip<localizes>:message = "Seconds to count after entering. 0 = start immediately."

my_countdown_component<public> := class<final_super>(component):
    @editable_number(int):
        ToolTip := SecondsToolTip
        Categories := array{CountdownCategory}
        MinValue := option{0}
        MaxValue := option{600}
    Seconds<public>:int = 5
```
- The v43.00 Scene Graph feature sample was updated as a model for attaching tooltips and categories (use it as a reference).

### 4. Do not swap an image that has localized versions by "delete -> rename"
- When UE deletes the source asset, it also deletes the localized version at the same path under `L10N/<language>/`.
- Swap by re-importing over the same asset (overwrite with the same name), and afterwards check that the `L10N/<language>/` side remains.
- Deleting also nulls the widget's brush reference and makes it dirty. Watch for redirector save failures too.
- Importing under a new name forces you to re-link the Verse references of the WBP and entities (a texture field cannot be written from MCP). Do not change the location or name; place it with the same name at the same position under `L10N/<language>/...`. Set the LOD group to UI (1 in [MobileRenderingChecklist](MobileRenderingChecklist.md)).

### 5. What goes into the po, and running Export Localization (Partially verified (v43.10, editor only); MCP export verified on v44.10)
- **Text assembled and shown with a Verse `string` does not go into the po and stays in English in every language.** Item names, mode names, bot names and so on should also be `message` (`<localizes>`) if you want them translated. If you do not change the English source, corrected translations carry over.
- New text goes into the po through **Build > Export Localization** (no session or Push needed). Up to v44.00 neither MCP nor the Python API offers it, so a human presses it in the menu (from v44.10 use the MCP procedure below). Export and automatic translation also run at publish / upload (Unverified: no recorded basis).
- After Export, all hand-corrected translations remained and only new msgids were added. Automatic translation targets only "untranslated" entries. If you change the English source, its translation returns to untranslated. Hand-entered translations go to review as "human translations", so check the result before publishing.
- Examples of automatic translation mistakes: translating "Open (a free slot)" as a verb, and breaking placeholders such as `{Money}`. When checking translations, mechanically verify that the number and names of placeholders match the source.
- Keep WBP text defaults in English. If they stay in Japanese, the translation source becomes Japanese at every Export.
- When changing a display name, do not change the inner name (enum values and so on); replace only the English `<localizes>` text and the po and glossary of each language. This does not affect save data or level references. For languages that get longer, shorten with a free translation.

#### Export through MCP (Verified (v44.10 editor / MCP))
Calling `ValkyrieLocalizationToolset.ExportLocalization {project:{refPath:<ValkyrieProject>}}` writes `Content/Localization/<Project>/<culture>/<Project>.po`. Verse `message` values appear as msgctxt / msgid. There are three conditions.

1. If the localization settings are not initialised it fails with "not initialized. Set them with SetLocalizationSettings first". Call `SetLocalizationSettings {nativeCulture, culturesToGenerate, poFormat}` first.
2. A single Verse compile error makes it fail with "Localization export failed … Check the log" (the log shows `LogGatherTextFromVerseCommandlet: Failed to build Verse scripts`). Get the build to pass first.
3. Unsaved asset changes are not included. Save first.

- For the `project` refPath, pick the entry with `bIsOpen` from the result of `ValkyrieProject.GetInfo`. The reason for a failure can be read with `Engine.LogSubsystem.GetLogEntries` (filter with `pattern`).
- Examples of machine translation mistakes: translating "Open" (an empty slot) as a verb, or breaking placeholders such as `{Money}`. Check mechanically that the number and names of placeholders match the source.
- To rename something shown to players, leave internal names (enum values and so on) alone and change only the English `<localizes>` text plus each language's po and glossary. Save data and level references are unaffected. For languages that run long, shorten by translating freely.

## Anti-patterns
- Creating a message with parameters inside option, as in `if (X := option{LocalizedMsg(Arg)})`.
- Hiding a display with an empty message (3 in [UMGVerseFieldBinding](UMGVerseFieldBinding.md)).
- Deleting and renaming the source image to rebuild the English version, and losing the Japanese version.

## Related
- [UMGVerseFieldBinding](UMGVerseFieldBinding.md)
- [MobileRenderingChecklist](MobileRenderingChecklist.md)
- [01_VerseLanguage/EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md)
