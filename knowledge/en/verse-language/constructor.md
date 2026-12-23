# constructor

> Summary: `<constructor>` marks a function that creates a class instance. Its body is an archetype, which allows validated construction and delegation to another constructor.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
MakeItem<constructor>(Value:int)<transacts> := item:
    X := Value
```

## Where it can be used
- Module-level functions only (V3604 on a class method).

## Rules
| What you write | Result |
|---|---|
| A return type (`Make<constructor>(V):item = item{...}`) | V3542 |
| A body that is not an archetype (e.g. calling `Print` first) | V3572 |
| `<suspends>` | V3604 |
| `<decides>` | Allowed; call as `if (O := Make[1])` |
| Calling `Make<constructor>(1)` outside | V3627 (delegation inside an archetype only) |
| Overloads with different parameter types | Compile |
| Writing fields after delegating | V3690 (write them first) |

- When a subclass delegates to the parent's constructor, write its own fields first.
- Fields written before delegating are not overwritten by the delegate (`Partially verified`; [class initialization](../uefn/01_VerseLanguage/ClassInitialization.md)).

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
