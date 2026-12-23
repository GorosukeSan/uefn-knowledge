# localizes (creating translatable messages)

> Summary: The `<localizes>` specifier turns a string into a translatable `message`. With parameters it becomes a function that builds a substituted text. The `:message` annotation is required and the right-hand side must be a string literal.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
Title<localizes>:message = "Hello"
Score<localizes>(Value:int):message = "Score: {Value}"
```

## Where it can be used
| Place | Allowed |
|---|---|
| Module-level constants and functions, class members | Yes |
| Inside a function (local) | No (V3651) |
| `var` | No (V3502 / V3509) |

## Rules
| Code | Result |
|---|---|
| `M<localizes> = "hi"` (no type) | V3560 |
| Right-hand side is a string constant `S` | V3638 (literal only) |
| Type written as `string` | V3509 |
| Unknown escape `\q` | V3100 |
| Parameterless constant used in a `<transacts>` function | Passes |
| Parameterized one called in a `<transacts>` / `<computes>` function | V3512 |
| Parameterized one called in a function with no specifier | Passes |
| Parameter types int, float, string, message, player | Pass the type check |
| Parameter type logic | V3509 |

- The official documentation lists string, int and float as parameter types. message and player pass the type check, but how they display in UEFN is Unverified.
- A `{Name}` that is not a parameter is not substituted and appears as written (Official docs).
- int arguments are displayed with digit grouping (Official docs).
- Use it for text shown on screen (UI, device messages), not for logs or internal IDs.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

Title<localizes>:message = "Welcome"

Score<localizes>(Value:int):message = "Score: {Value}"

# Build parameterized messages outside failure contexts and transacts functions
MakeScoreText(Value:int):message =
    Score(Value)
```

## Common mistakes
- Calling the parameterized form inside an `if` condition or `option{}`.
- Writing a concatenation (`"A" + "B"`) on the right-hand side.

## Related
- [message](message.md) / [string](string.md) / [effects](effects.md)
- [Localized messages](../uefn/01_VerseLanguage/LocalizedMessages.md)
