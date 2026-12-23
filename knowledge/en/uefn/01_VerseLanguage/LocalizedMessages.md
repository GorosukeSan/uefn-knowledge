# How to build `<localizes>` messages and their constraints

> Summary: A `<localizes>` function with parameters is no_rollback, so it cannot be called inside a `<transacts>`/`<decides>` function or inside `option{}` (3512). Define each displayed sentence as its own `<localizes>` message (do not write a generic function that turns a string straight into a message), and place the call outside failure contexts.
> Applies to: UEFN v43.00 (the §6 observations are from v43.12) | Confidence: Official docs

## Problem / Background
- Making a function that builds UI text `<decides><transacts>`, or creating the text inside `option{ view{Text := Msg(X)} }`, gives 3512.
- Sometimes you want a message as a class field default.

## Solution
### 1. Define a `<localizes>` message for each displayed sentence
Make the whole sentence one message and turn only the changing parts into parameters (string, int, float). The caller picks the sentence and passes it to the display as a message.
```verse
using { /Verse.org/Simulation }

round_messages<public> := module:
    # Define one per displayed sentence. The whole sentence becomes a translation target
    RoundStartedText<public><localizes>:message = "Round started"
    RemainingTimeText<public><localizes>(Seconds:int):message = "{Seconds} seconds left"
    WinnerText<public><localizes>(Name:string):message = "{Name} wins"

# Caller: picks the sentence and passes it to the display as a message
round_announcer<public> := class:
    var CurrentText<private>:?message = false

    # Called by whatever advances the round
    AnnounceStart<public>():void =
        Show(round_messages.RoundStartedText)

    AnnounceRemaining<public>(Seconds:int):void =
        Show(round_messages.RemainingTimeText(Seconds))

    AnnounceWinner<public>(Name:string):void =
        Show(round_messages.WinnerText(Name))

    # Where it is handed to the real UI (a text widget, etc.). Here it is only stored
    Show(Text:message):void =
        set CurrentText = option{Text}
```
(type-checked, v44.00)

Do not write a generic function that turns a string straight into a message.
```verse
# NG: the sentence is not a translation target, and you end up building the UI from strings
TextMessage<public><localizes>(Text:string):message = "{Text}"
Show(TextMessage("{Seconds} seconds left"))
```

### 2. A function that returns display data returns `?T`, not `<decides>`
Build the text first, outside the option, then pack it in.
Also keep the call outside the `if` condition (`View := MakeView(Item)` -> `if (V := View?)`). A `for` condition is also a failure context, so do not call a function that contains a `<localizes>` call with parameters there. Call it in the body to build an array, then unwrap it in the condition of a second `for`.
```verse
using { /Verse.org/Simulation }

item_info<public> := struct:
    Name<public>:string = ""
    Price<public>:?int = false

item_view<public> := struct:
    Label<public>:message
    Price<public>:int

shop_view_builder<public> := class:
    ItemLabel<localizes>(Name:string):message = "Item: {Name}"

    # Returns false for an item with no price. Do not make it <decides>
    MakeView<public>(Item:item_info):?item_view =
        Label := ItemLabel(Item.Name)          # create outside a failure context
        if (Price := Item.Price?):
            option{item_view{Label := Label, Price := Price}}
        else:
            false

    # Called by whoever builds the screen. Returns display data only for items that have a price
    MakeViews<public>(Items:[]item_info):[]item_view =
        MaybeViews := for (Item : Items):
            MakeView(Item)                     # call it in the for body (the condition is a failure context)
        for (MaybeView : MaybeViews, View := MaybeView?):
            View                               # the condition is the filter: items with no price are skipped
```
(type-checked, v44.00)
- `for` is an expression that returns an array of the body's values. `MakeViews` returns that array as is.

### 3. A field default is a `<localizes>` constant with no parameter
A message used as a class field default is defined as a `<localizes>` constant with no parameter.

### 4. `{` and `}` in a string are interpolation
For strings that contain literal braces, such as JSON, escape them as `\{` and `\}`.

### 5. Constraints from the official docs
- (Official docs) The `: message` type annotation is required (`X<localizes> := "..."` is an error). The right-hand side must be a string literal only (`"A" + "B"` is not allowed). It cannot be defined inside a function. It can be a class member and can be override / abstract.
- (Official docs) The only parameter types are string, int and float (not `?string` or class types). No expressions can be written inside `{}`.
- (Official docs) **A name that is not a parameter written as `{Name}` is not substituted and appears as literal text** (it is not an error). Check the spelling of parameter names.
- (Official docs) An int parameter is formatted with digit-grouping commas (1000 -> "1,000"). The same goes for `RemainingTimeText` in 1. For numbers that need no grouping, such as IDs or years, convert to string before passing.
- (Official docs) Do not stitch sentence fragments together; define one complete sentence.
- A `<localizes>` message is initialized with a string literal and the type `message` must be stated. Unknown escape characters cannot be used.
- To concatenate while keeping messages, use the standard `Join(Messages:[]message, Separator:message)<transacts>:message`. The contents of a `message` (key, default text, substitutions) are `<epic_internal>` and cannot be read, and as of v43.00 there is no way to build one other than `<localizes>` (stated in the digest).

### 6. On an island with in-island transactions (V-Bucks offers), upload stops unless message translations are non-empty in every language (Partially verified: confirmed by hash comparison of the translation file copy that gets uploaded)
- It stops with "In-island transactions must be translated into all available languages". The PO that goes into the upload is not the one in the project's `Content/Localization` but the PO in a per-PC working localization folder (a temporary folder under the user's local app data). The PO in Content is imported only when it is newer than the working one. An empty `msgstr` in Content does not erase a translation in the working PO.
- There is a case where it had been passing because an old working PO was filled by machine translation. If you change the English source, the export empties that entry's translation in every language.
- Check in the translation data (PO) together with the asset (if only one is checked in, it is not used). The `description_component` message of equipment could neither be read nor written from Python even in v43.12, and must be done by hand in the editor.
- Unverified: if the island's translation mode is "machine-translate only sentences with empty translations", a translation in the Content PO should not be overwritten by machine translation (not confirmed).

## Anti-patterns
- Adding `<transacts>` to a function that builds display text.
- Writing a generic function that turns a string straight into a message (`XxxMessage(Text:string)`) and displaying strings you assembled (the sentence is not a translation target; define a `<localizes>` per sentence).

## Related
- [EffectSpecifiersAndNoRollback](EffectSpecifiersAndNoRollback.md)
- [CompileErrorCodes](CompileErrorCodes.md)
