# enum<open> / enum<closed>

> Summary: These specifiers decide whether an enum may gain values after publishing (`<open>`) or not (`<closed>`, the default). They affect `case` exhaustiveness and what can change after publishing.
> Applies to: UEFN v44.10

## Syntax
```verse
# fragment
dir := enum:
    North
    South
kind := enum<open>:
    Sword
    Bow
state := enum<closed>:
    Idle
```

## Where it can be used
| Specifier | Where |
|---|---|
| `<open>` | enum |
| `<closed>` | enum. On class or struct it is V3596 |

## Rules
| Code | Result |
|---|---|
| All values listed in a closed `case` | Passes |
| Closed `case` missing values, no `_ =>` | V3512 |
| Closed, all values plus `_ =>` | Passes with warning V2302 (unreachable) |
| Open `case` without `_ =>` | V3512 |
| Open `case` with `_ =>` | Passes |
| Open `case` in a `<decides>` function | Passes without `_ =>` (it fails instead) |
| `<open><closed>` / `<open><open>` | V3604 / V3681 |

- After publishing: a closed enum cannot gain, lose, reorder or rename values or become open. An open one can gain and reorder values but not remove or rename them.
- For an `@editable` enum, append values only at the end, even when it is open. In the v43.10 editor, inserting a value in the middle shifted the values of components already placed in the level to different ones.
- A persistable enum can also gain values if it is `<open>`.
- Make growing categories (weapon or enemy kinds) open, and fixed ones (directions) closed.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

direction := enum:
    North
    South

weapon := enum<open>:
    Sword
    Bow

Label(Value:direction)<computes>:string =
    case (Value):
        direction.North => "N"
        direction.South => "S"

Describe(Value:weapon)<computes>:string =
    case (Value):
        weapon.Sword => "sword"
        weapon.Bow => "bow"
        _ => "unknown"
```

## Common mistakes
- Forgetting `_ =>` in a `case` on an open enum.
- Publishing as closed something that may grow (it cannot be changed later).

## Related
- [case](case.md) / [enum](enum.md) / [persistable](persistable.md)
- [Compatibility after publishing](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
