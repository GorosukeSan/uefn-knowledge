# constructor

> Summary: `<constructor>` marks a function that creates a class instance. Its body is an archetype, which allows validated construction and delegation to another constructor.
> Applies to: UEFN v44.10

## Syntax
```verse
MakeItem<constructor>(Value:int)<transacts> := item:
    X := Value
```

## Where it can be used
- Module-level functions only (V3604 on a class method).

| What it creates | Result |
|---|---|
| class | Allowed |
| Parametric class (`MakeBox<constructor>(V:t where t:type)<transacts> := box(t):`) | Allowed. `MakeBox(1)` gives a `box(int)` |
| `<abstract>` class | V3571 |
| struct, interface | V3502 |

## Rules
| What you write | Result |
|---|---|
| A return type (`Make<constructor>(V):item = item{...}`) | V3542 |
| A body that is not an archetype (e.g. calling `Print` first) | V3572 |
| `<suspends>` | V3604 |
| `<decides>` | Allowed; call as `if (O := Make[1])` |
| Calling `Make<constructor>(1)` outside | V3627 (delegation inside an archetype only) |
| Overloads with different parameter types, named parameters `(?Value:int = 3)` | Compile |
| Leaving out a field without a default | V3600 |
| `Self` in the body | V3548 |
| A field default `Item:item = MakeItem()` | V3582 |
| Calling a constructor with no effect specifier from a `<transacts>` function | V3512 |

A constructor with no effect specifier is treated as code that cannot be rolled back, like any other function. Add `<transacts>` so that it can be called in an `if` condition or from a `<transacts>` function.

## Execution order
The body runs in the order written, not in declaration order. Use `let:` for a value shared by several fields and `block:` for statements in between.

```verse
rect := class:
    Width:int
    Area:int

MakeSquare<constructor>(Side:int)<transacts><decides> := rect:
    block:
        Side > 0           # 1. Check the condition first
    let:
        Size := Side * 10  # 2. Shared value
    Width := Size          # 3. Fields
    Area := Size * Size
```

If it fails partway, changes made so far are rolled back. A `block:` written in the class itself runs after this body. When you delegate (below), whether the subclass's `block:` runs before or after the parent's constructor differs between runtimes, so do not depend on it.

## Delegation
When a subclass delegates to the parent's constructor, write its own fields first.

```verse
square := class(rect):
    Name:string

MakeNamedSquare<constructor>(Side:int, Name:string)<transacts><decides> := square:
    Name := Name
    MakeSquare<constructor>[Side]
```

| Code | Result |
|---|---|
| Writing fields after delegating | V3690 |
| Writing `block:` after delegating | Compiles. It runs after the delegate finishes |
| Delegating twice in one archetype | V3631 |
| Another constructor of the same class, or of the immediate parent | Allowed |
| A constructor of a grandparent or an unrelated class | V3635 |
| Delegating to a `<decides>` constructor | Use square brackets, `MakeSquare<constructor>[Side]` |
| Delegating to a function without `<constructor>` | V3627 |

Fields written before delegating are not overwritten by the delegate ([class initialization](../uefn/01_VerseLanguage/ClassInitialization.md)).

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

seat_ticket := class:
    Seat:int

# Construction itself fails when the check fails
MakeSeatTicket<constructor>(Seat:int)<transacts><decides> := seat_ticket:
    Seat := block:
        Seat >= 1
        Seat

constructor_demo_device := class(creative_device):
    OnBegin<override>()<suspends>:void =
        if (Ticket := MakeSeatTicket[3]):
            Print("seat {Ticket.Seat}")
```

## Common mistakes
- Writing a return type (V3542).
- Calling a `<decides>` constructor with parentheses (V3511).

## Related
[archetype](archetype.md) / [decides](decides.md) / [final](final.md) / [class](class.md) / [Class initialization](../uefn/01_VerseLanguage/ClassInitialization.md)
