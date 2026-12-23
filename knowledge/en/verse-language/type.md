# type (the type of types)

> Summary: `type` is the type that represents types. Use it for type parameters (`where t:type`), type aliases, constrained types `type{_X:int where ...}` and function types `type{_():void}`.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
id := int
pct := type{_X:int where 0 <= _X, _X <= 100}
callback := type{_(:int):void}
```

## Rules
| Item | Detail |
|---|---|
| Type alias | Creates no new type (an int can be passed to `id := int`) |
| Variables and fields | Can hold a type, as in `var T:type = int` |
| Constrained type | An out-of-range constant is V3509 in a variable or argument, V3510 as a function's return value. Convert with `pct[V]` (failable); `pct(V)` is V3509 |
| Inside `type{...}` | Only function declarations and `where` (`type{1 + 1}` is V3552) |
| Effects on function types | `type{_()<suspends>:void}` is allowed |
| `type` as a definition name | V3514 |

- Use `where t:type` to merge code that differs only in type, constrained types for value ranges, and function types for callbacks.
- To hold "a subtype of c" as a value use [subtype](subtype.md).

## Observed behaviour
- `type{_X:int where 0 <= _X, _X < 10}` passes a UEFN build, and an out-of-range `12` is V3509. `n[X]` checks the range at run time (Build-verified, v44.10).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

percent := type{_X:int where 0 <= _X, _X <= 100}
on_change := type{_(:int):void}

# Returns the value only if it fits in the range
ToPercent(V:int)<decides><transacts>:percent =
    percent[V]

Apply(Callback:on_change, V:int):void =
    Callback(V)

Ignore(V:int):void = {}

Run():void =
    if (P := ToPercent[40]):
        Apply(Ignore, P)
```

## Common mistakes
- Thinking a type alias prevents mixing up IDs.
- Going generic with `X:any` and losing the type. Use `X:t where t:type`.

## Related
- [where](where.md) / [subtype](subtype.md) / [any](any.md) / [comparable](comparable.md)
