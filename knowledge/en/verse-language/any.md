# any

> Summary: `any` is the supertype of all types. Anything can be passed to it, but afterwards it cannot be compared, formatted or cast back.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
F(X:any):void
[]any
[int]any
```

## Rules
- Any value can be passed as `any`.
- You cannot get the original type back: a class cast `c[X]`, a cast through `castable_subtype`, and `int[X]` are all V3509.
- It cannot be compared with `=` (V3509) and cannot be a map key (it can be a map value).
- It cannot be interpolated into a string (`"{X}"` is V3509) and has no members (V3506).
- An array mixing int and string is inferred as `[]comparable`; it also fits a `[]any` variable.
- Unrelated types in `if` branches or `or` may widen to `any`.
- `any` cannot be used as a definition name (V3514).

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
[comparable](comparable.md) / [void](void.md) / [where](where.md) / [subtype](subtype.md) / [EqualityAndNumericPitfalls](../uefn/01_VerseLanguage/EqualityAndNumericPitfalls.md)
