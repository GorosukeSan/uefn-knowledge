# message (the type for translatable text)

> Summary: `message` is the type of translatable text, created only by definitions marked `<localizes>`. It is distinct from `string` and is what display APIs take. It cannot be compared with `=` or concatenated with `+`.
> Applies to: UEFN v44.10

## Syntax
```verse
Title<localizes>:message = "Score"
Score<localizes>(Value:int):message = "Score: {Value}"
```

## Rules
| Code | Result |
|---|---|
| Omitting `: message` | V3639 |
| Right-hand side `"a" + "b"` | V3638 (one literal only) |
| Embedding an expression such as `{N + 1}` | V3652 |
| Parameter of class, enum, `logic`, array or option type | V3509 (see the table in [localizes](localizes.md)) |
| A name that is not a parameter, `{Nope}`, in a parameterized message | Passes the type check (it appears as written) |
| `{Nope}` in a parameterless constant | V3638 |
| A `message` inside an ordinary string, `"{Title}"` | V3509 (use `Localize(Title)`) |
| `message` as a map key | V3509 (it cannot be compared) |
| Putting a `string` in a `message` parameter, variable or field | V3509 |
| Returning a `string` from a function that returns `message` | V3510 |
| `message{}` | V3593 |
| `+` / `=` between messages | V3509 (concatenate with `Join`) |
| Defining one inside a function | V3651 |
| Building a parameterized message in a `<computes>` function | V3512 (parameterless constants can be read) |
| Naming a definition `message` | V3532 (also V3588 where the type `message` is used in the same scope) |

Use it for text players see, such as UI and notifications. Define one complete sentence instead of joining fragments. int arguments are formatted with digit grouping. `Print` accepts a message as is.

To turn a string into a message, pass it through a message that has only a string parameter. The string itself is not translated, so use this for player names and other text that needs no translation.

```verse
AsText<localizes>(Text:string):message = "{Text}"
```

A message can be stored in a `var`, an array, an option or a class field, such as `Names:[]message = array{TitleA, TitleB}`.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

hud_texts := class:
    Title<localizes>:message = "Result"
    Points<localizes>(Value:int):message = "Points: {Value}"

Pick(T:hud_texts, Value:int):message =
    if (Value > 0):
        T.Points(Value)
    else:
        T.Title
```

## Common mistakes
- Passing a plain string where a `message` is expected (V3509).
- Misspelling `{Parameter}` (no error is raised).

## Related
- [localizes](localizes.md) / [string](string.md)
- [message API](../verse-api/Verse/message/README.md) / [Localized messages](../uefn/01_VerseLanguage/LocalizedMessages.md)
