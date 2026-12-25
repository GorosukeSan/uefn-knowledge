# localizes (creating translatable messages)

> Summary: The `<localizes>` specifier turns a string into a translatable `message`. With parameters it becomes a function that builds a substituted text. The `:message` annotation is required and the right-hand side must be a string literal.
> Applies to: UEFN v44.10

## Syntax
```verse
Title<localizes>:message = "Hello"
Score<localizes>(Value:int):message = "Score: {Value}"
```

## Where it can be used
| Place | Allowed |
|---|---|
| Module-level constants and functions, members of classes and interfaces | Yes |
| Struct members | Parameterless constants only (with parameters: V3603) |
| Inside a function (local) | No (V3651) |
| `var` | No (V3502 / V3509) |

## Rules
| Code | Result |
|---|---|
| `M<localizes> := "hi"` (no type) | V3639 and V3560 |
| An expression `{N + 1}`, or a dotted name `{Player.Name}` | V3652 (compute first, pass the result) |
| `M<localizes><computes>(N:int):message` | V3596 |
| `M<localizes>(N:int)<computes>:message` | Passes, but does not change where it can be called (V3512 from a `<computes>` function) |
| Right-hand side is a string constant `S` | V3638 (literal only) |
| Type written as `string` | V3509 |
| Unknown escape `\q` | V3100 |
| Parameterless constant used in a `<transacts>` function | Passes |

A parameterized message counts as work that cannot be rolled back, which limits where it can be called.

| Calling `Score(1)` in | Result |
|---|---|
| A function with no specifier, or a `<suspends>` function | Passes |
| The body of `if`, `else` or `for` in a function with no specifier | Passes |
| A `<transacts>` or `<computes>` function | V3512 |
| An `if` condition, or inside `option{}` | V3512 |
| A field default, or a module-level constant | V3582 |

| Parameter type | Result |
|---|---|
| `string`, `int`, `float` | Usable (the three the official documentation lists) |
| `message`, `agent`, `player` | Pass the type check |
| Narrowed `type{X:int where X > 0}` | Passes the type check |
| `logic`, `char`, `rational`, enums, classes, `entity` | V3509, even if the text does not use the parameter |
| `?int`, `[]int`, `[]string` | V3509, likewise |

- Convert enums and arrays to `string` first.
- Named parameters and defaults work: `Score<localizes>(?Value:int = 0):message`.
- In a parameterized message, a `{Name}` that is not a parameter is not substituted and appears as written. In a parameterless constant it is V3638. Write `\{` and `\}` for literal braces. In a Verse runtime outside UEFN, `\{Value\}` was still replaced when `Value` is also a parameter, so use a different name there.
- A child class can replace the text: if the parent has `Title<localizes>:message`, with or without a text, write `Title<localizes><override>:message = "..."` in the child. Leaving out `<localizes>` on the child is V3509.
- int arguments are displayed with digit grouping.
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
