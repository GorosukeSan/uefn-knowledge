# allocates

> Summary: `<allocates>` is the effect specifier for creating values that have identity or mutable state. It matters for `var` definitions and for instantiating `<unique>` classes.
> Applies to: UEFN v44.10

## Syntax
```verse
Name(Args)<allocates>:return_type
ticket := class<unique><allocates>:
```

## Where it can be used
- Functions and methods, classes, structs and interfaces, function types.

## Rules
| What you write | Result |
|---|---|
| `var X:int = 0` in an `<allocates>` function | Compiles |
| Reading that `var` in the `<allocates>` function | V3512 (no reads) |
| A `var` definition in a `<computes>` function | V3512 (no allocates) |
| `set` in an `<allocates>` function | V3512 (no reads/writes) |
| Creating a `class<unique><allocates>` in an `<allocates>` function | Compiles |
| Creating it in a `<computes>` function | V3512 |
| Creating a class, struct or `class<unique>` with no effect specifier in an `<allocates>` function | V3512 (it counts as `<transacts>`) |
| `class<unique><computes>` | V3512 (unique has the allocates effect) |
| Creating a non-unique `class<computes>` in an `<allocates>` function | Compiles |
| `<computes><allocates>` | Allowed |
| Together with `<transacts>` | V3565 |

- Two `<unique>` values created with the same arguments are not equal with `=` ([unique](unique.md)).
- Creating `event(int){}` in an `<allocates>` function is V3512 (`event` counts as `<transacts>`).
- A function that defines, sets and reads a local `var` needs `<transacts>`. `<allocates>` alone is enough only when it returns what it created.
- Ordinary factory functions can simply be `<transacts>`. Use `<allocates>` when you want to say "allocation only".

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

ticket := class<unique><allocates>:
    Number:int = 0

# Creating a value with identity is an allocation
NewTicket()<allocates>:ticket =
    ticket{}

ticket_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        First := NewTicket()
        Second := NewTicket()
        # Same contents, different identity
        if (First <> Second):
            Print("different tickets")
```

## Common mistakes
- Writing `class<unique><computes>`.
- Expecting `set` to work under `<allocates>`.

## Related
[effects](effects.md) / [unique](unique.md) / [writes](writes.md) / [transacts](transacts.md) / [computes](computes.md) / [var](var.md)
