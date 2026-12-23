# enum

> Summary: An `enum` is a type whose value is one of a list of names, written `type.Name`. Exhaustiveness in `case` differs between closed (default) enums and `enum<open>`.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
door_state := enum{Closed, Open}
direction := enum:
    North
    South
event_kind := enum<open>{Start, Stop}     # values can be added after publishing
```

## Rules
- Enums are defined at module level only (V3502 inside a function).
- Values are qualified, `direction.North` (`North` alone is V3506).
- No numbers can be assigned (`enum{A = 1}` is V3546) and it cannot be used as `int` (V3510).
- Repeating a name is V3532. An empty `enum{}` can be defined.
- `=` / `<>` work, ordering is V3509. Enums can be map keys.
- They cannot be interpolated into strings (V3509); write a naming function.
- A closed enum needs no `_` when `case` lists every value (otherwise V3512, allowed inside `<decides>`). A `_` after all values is warning V2302.
- `enum<open>` needs `_` or `<decides>` even when all values are listed.
- An enumerator that clashes with a reserved or outer name can be qualified: `enum{(direction:)Start, B}`.

## Observed behaviour
- `Verified` (v44.10): case on enum values, enums as map keys, `Find`.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

door_state := enum:
    Closed
    Opening
    Open

enum_demo_device := class(creative_device):
    # A closed enum needs no wildcard when every value is listed
    StateName(State:door_state):string =
        case (State):
            door_state.Closed => "closed"
            door_state.Opening => "opening"
            door_state.Open => "open"

    OnBegin<override>()<suspends>:void =
        Print(StateName(door_state.Opening))
```

## Common mistakes
- Writing a value without the type name.
- Assuming `enum<open>` needs no `_` because all values are listed.
- Trying to convert an enum to a string or number directly.

## Related
[case](case.md) / [open_closed](open_closed.md) / [comparable](comparable.md) / [false_true](false_true.md) / [ControlFlowPitfalls](../uefn/01_VerseLanguage/ControlFlowPitfalls.md)
