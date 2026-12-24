# Verse.Localize

> Summary: Turns a `message` into a string in the current language.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## How to use it
`Print` and UI text take a `message` directly, so you rarely need this. Use it to pass text to something that only takes a `string`, or to count characters.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

ScoreText<localizes>(Score:int):message = "Score: {Score}"

# For example, to pick a smaller font for long text. The length is in bytes
IsLongText(Text:message, MaxBytes:int)<transacts><decides>:void =
    Localize(Text).Length > MaxBytes

ShowScore(Score:int):void =
    Text := ScoreText(Score)
    if (IsLongText[Text, 15]):
        Print("long")
```

Numbers passed as arguments are formatted differently from `"{X}"` in a string. A `message` adds thousands separators and keeps at most three decimals.

## Behavior and notes
Once it is a string, it no longer follows the player's language. Keep it as a `message` until you display it.

`Length` of a `string` counts bytes, and a Japanese character counts as 3. Keep that in mind when using it as a character count.

## Declaration
```verse
# Makes a `string` by localizing `Message` based on the current `locale`.
Localize<native><public>(Message:message)<reads>:string
```

## Related
- [message](../message/README.md)
- [How to build `<localizes>` messages and their constraints](../../../uefn/01_VerseLanguage/LocalizedMessages.md)
