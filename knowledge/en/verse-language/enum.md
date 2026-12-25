# enum

> Summary: An `enum` is a type whose value is one of a list of names, written `type.Name`. Exhaustiveness in `case` differs between closed (default) enums and `enum<open>`.
> Applies to: UEFN v44.10

## Syntax
```verse
door_state := enum{Closed, Open}
direction := enum:
    North
    South
event_kind := enum<open>{Start, Stop}     # values can be added after publishing
```

## Rules
- Enums are defined at module level only (V3502 inside a function or class). They cannot be parametric: `e(t:type) := enum{A}` is V3502.
- Values are qualified, `direction.North` (`North` alone is V3506).
- No numbers can be assigned (`enum{A = 1}` is V3546) and it cannot be used as `int` (V3509 in a variable or argument, V3510 as a return value).
- Repeating a name is V3532. An empty `enum{}` can be defined.
- `=` / `<>` work, ordering is V3509. Enums can be map keys. `=` between two different enums compiles but always fails.
- They cannot be interpolated into strings (V3509); write a naming function. If that function is a module-level `ToString(State:door_state):string`, `"{State}"` works as is.
- `for (X : direction)` cannot list the values (V3524). Prepare an array, such as `AllDirections:[]direction = array{direction.North, direction.South}`.
- A closed enum needs no `_` when `case` lists every value (otherwise V3512, allowed inside `<decides>`). A `_` after all values is warning V2302.
- `enum<open>` needs `_` or `<decides>` even when all values are listed.
- An enumerator with the same name as an outer function, constant or module is V3532. Qualify it, also for reserved words: `enum{(direction:)Start, B}`. Callers still write `direction.Start`. Two enums may use the same enumerator name.
- The specifiers allowed are `<open>`, `<closed>` and `<persistable>`. Both `<open>` and `<closed>` is V3604; `<castable>`, `<unique>` and `<concrete>` are V3596.

## Observed behaviour
- v44.10: case on enum values, enums as map keys, `Find`.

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
[case](case.md) / [open_closed](open_closed.md) / [comparable](comparable.md) / [false_true](false_true.md) / [Control-flow pitfalls](../uefn/01_VerseLanguage/ControlFlowPitfalls.md)
