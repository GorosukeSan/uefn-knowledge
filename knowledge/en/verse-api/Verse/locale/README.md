# locale

> Summary: The language setting used when a [message](../message/README.md) is turned into text.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## Behavior and notes
There is no way to create or read a value of this type (v44.10). [Localize](../Verse/Localize.md) uses the current language on its own. You cannot pick a language from code, so pass on-screen text around as a `message` and let each player's client translate it.

## Declaration
```verse
# Used for message localization.
locale<native><public> := struct<epic_internal>:
```

## Related
- [UI text and localization](../../../uefn/03_UI_Presentation/UITextLocalization.md)
