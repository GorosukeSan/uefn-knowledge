# message (the type for translatable text)

> Summary: `message` is the type of translatable text, created only by definitions marked `<localizes>`. It is distinct from `string` and is what display APIs take. It cannot be compared with `=` or concatenated with `+`.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
Title<localizes>:message = "Score"
Score<localizes>(Value:int):message = "Score: {Value}"
```

## Rules
| Code | Result |
|---|---|
| Omitting `: message` | V3639 |
| Right-hand side `"a" + "b"` | V3638 (one literal only) |
| Embedding an expression such as `{N + 1}` | V3652 |
| Parameter of class type or `logic` | V3509 |
| A name that is not a parameter, `{Nope}` | Passes the type check (per Official docs it appears as written) |
| Putting a `string` where a `message` is expected | V3510 |
| `message{}` | V3593 |
| `+` / `=` between messages | V3509 (concatenate with `Join`) |
| Defining one inside a function | V3651 |
| Building a parameterized message in a `<computes>` function | V3512 (parameterless constants can be read) |
| Naming a definition `message` | V3588 |

Use it for text players see, such as UI and notifications. Define one complete sentence instead of joining fragments (Official docs). int arguments are formatted with digit grouping (Official docs).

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
- Passing a plain string where a `message` is expected (V3510).
- Misspelling `{Parameter}` (no error is raised).

## Related
- [localizes](localizes.md) / [string](string.md)
- [message API](../verse-api/Verse/message/README.md) / [Localized messages](../uefn/01_VerseLanguage/LocalizedMessages.md)
