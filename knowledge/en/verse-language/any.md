# any

> Summary: `any` is the supertype of all types. Anything can be passed to it, but afterwards it cannot be compared, formatted or cast back.
> Applies to: UEFN v44.10

## Syntax
```verse
F(X:any):void
[]any
[int]any
```

## Rules
- Any value can be passed as `any`.
- You cannot get the original type back: a class cast `c[X]`, a cast through `castable_subtype`, and `int[X]` are all V3509. So is a plain assignment, `X:int = A`.
- It cannot be compared with `=` (V3509) and cannot be a map key (it can be a map value).
- It cannot be interpolated into a string (`"{X}"` is V3509) and has no members (V3506).
- An array mixing int and string is inferred as `[]comparable`; it also fits a `[]any` variable.
- `if` branches or `or` with classes that share no parent have type `any`.
- `any` cannot be used as a definition name (V3514).

### Which way values convert
A value goes only from a narrower type to a wider one.

| From | Accepted as is by |
|---|---|
| Any type | `any`, `void` |
| A type that `=` can compare | `comparable` |
| int | `rational` |
| A subclass | Its parent class, interfaces it implements |
| A ranged int (`type{_X:int where ...}`) | int |
| `[]int`, `?int`, `[int]int` | The same container with a wider content, such as `[]any`, `?rational`, `[int]rational` |
| A tuple | An array whose element type accepts every element |
| A map | `weak_map` |

The reverse direction, and any assignment between int, float, char, string, logic and enum, is an error: V3509 for variables, `set` and arguments, V3510 for a return value. Conversions to and from int are listed in [int](int.md).

Use it only where values are passed through without being inspected. For generic code that keeps the type use `X:t where t:type` ([where](where.md)); if you need comparison use [comparable](comparable.md).

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

any_demo_device := class(creative_device):
    # Only counts; never inspects the values
    CountAll(Values:[]any):int =
        Values.Length

    OnBegin<override>()<suspends>:void =
        Mixed:[]any = array{1, "two", false}
        Print("count={CountAll(Mixed)}")
```

## Common mistakes
- Trying to recover the original type from `any` later.
- Not noticing that inference produced `any` and then getting member-access errors (add a type annotation).
- Using `any` as a map key.

## Related
[comparable](comparable.md) / [void](void.md) / [where](where.md) / [subtype](subtype.md) / [Pitfalls in comparison, numbers and strings](../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)
