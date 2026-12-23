# then / else

> Summary: `then` / `else` write the success and failure branches of [if](if.md). `then:` is used with the multi-line `if:` form. An `if` that yields a value needs `else`.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
if (C) then A else B

if:
    Condition1
    Condition2
then:
    A
else:
    B
```

## Rules
| Code | Result |
|---|---|
| `then:` / `else:` without `if` | V3100 |
| `elif` / `elsif` | V3100 (write `else if`) |
| Two `else` | V3100 |
| Value-returning `if` without `else` | V3510 (may be omitted in a void function) |
| `if:` with only `else:` and no `then:` | Value treated as void |
| `if (A > 0) then {1} else {0}` | Passes |
| `then` / `else` as a definition name | V3100 |

- Unrelated `then` and `else` types join to a common type (such as `comparable`).
- The branches are not failure contexts, so their `set`s are not rolled back.
- Names bound in the condition are visible only in the `then` side.
- Use `else if` for stepwise branching and [case](case.md) for a list of values.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

Grade(Score:int)<computes>:string =
    if:
        Score >= 0
        Score <= 100
    then:
        if (Score >= 60):
            "pass"
        else:
            "fail"
    else:
        "invalid"
```

## Common mistakes
- Using a condition binding inside `else` (V3506).

## Related
- [if](if.md) / [case](case.md) / [do](do.md) / [failure](failure.md)
