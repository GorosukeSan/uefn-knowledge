# type (the type of types)

> Summary: `type` is the type that represents types. Use it for type parameters (`where t:type`), type aliases, constrained types `type{_X:int where ...}` and function types `type{_():void}`.
> Applies to: UEFN v44.10

## Syntax
```verse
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

### Type aliases
An alias may take a type.

```verse
table(v:type) := [string]v

Find(Scores:table(int), Name:string)<decides><transacts>:int =
    Scores[Name]
```

| Code | Result |
|---|---|
| `names := ?string` or `table(v:type) := [string]v` at module level | Compiles |
| `names := ?string` inside a class or function | V3502. Move it to module level |
| An alias that refers back to itself, `a := ?a` | V3502 |
| A `<public>` alias of a class that is not `<public>` | V3593 |
| Creating with `d{}` or inheriting with `class(d)` through an alias of a class | Compiles |

### Constrained types
Conditions compare an int or float with a literal number using `<`, `<=`, `>` or `>=`.

| Code | Result |
|---|---|
| `ratio := type{_X:float where 0.0 <= _X, _X <= 1.0}` | Compiles |
| Comparing with a named constant, `_X <= Max` | V3502 |
| `_X <> 0`, `_X * 2 < 10` | V3502 |
| `type{_X:string where ...}` | V3502 |
| Passing an int to the `ratio` above, `ratio[1]` | V3509. Write `ratio[1.0]` |
| Passing a 0-5 value to a 0-10 parameter | Compiles. The reverse is V3509 |
| Calculating `P + 1` from a `pct` value `P` and returning it as `pct` | V3510. The result is a plain int; convert it again with `pct[P + 1]` |

A constrained value can be used as an ordinary int or float, and the type can be used for an `@editable` field.

### Function types
`int -> int` is a short form when only the parameter and return type matter. In the table, `cat` is a subclass of `animal`.

| Function passed | Accepted by `type{_(:cat)<transacts>:void}` |
|---|---|
| Fewer effects (`<computes>`) | Yes |
| More effects (no specifier, `<suspends>`) | V3509 |
| A parameter of the parent type (`F(X:animal)`) | Yes |

A function that takes a type as a parameter, such as `Make(t:type):[]t = array{}`, is called with the type, `Make(int)`. Use this form instead of [where](where.md) when the type appears only in the return type.

## Observed behaviour
- `type{_X:int where 0 <= _X, _X < 10}` passes a UEFN build, and an out-of-range `12` is V3509. `n[X]` checks the range at run time (v44.10).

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
