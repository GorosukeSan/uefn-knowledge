# where

> Summary: `where` declares type parameters and their constraints, written after the parameters as in `F(X:t where t:subtype(comparable))`; types are inferred from the arguments.
> Applies to: UEFN v44.10

## Syntax
```verse
F(A:t, B:t where t:type):t
G(A:t, B:u where t:type, u:type):t
```

## Constraints
| Constraint | Types accepted | What the function can do |
|---|---|---|
| `t:type` | Anything | Receive, store and return it |
| `t:subtype(comparable)` | Comparable types | `=`, `<>`, map keys `[t]v` |
| `t:subtype(base)` | `base` and its subclasses | Use fields and methods of `base` |
| `t:subtype(iface)` | Types implementing the interface | Call the interface's methods |
| `t:subtype(int)` | int and constrained ints | Arithmetic. The result is int |
| `t:castable_subtype(base)`, `t:concrete_subtype(base)` | As in the table of [subtype](subtype.md) | Same as `t:subtype(base)` |
| `u:subtype(t)` | Subtypes of `t` | Return a `u` as `t` |

- With `t:subtype(base)` the return type stays the type passed in. `F(X:base):base` returns `base` even for a subclass.
- A value type cannot be written directly: `t:comparable`, `t:int` and `t:base` are V3502. Wrap it in `subtype(...)`.
- Only one constraint is allowed. To require two interfaces, combine them with `both := interface(iface_a, iface_b){}` and write `t:subtype(both)`. The class must implement `class(both)`; one that implements `class(iface_a, iface_b)` is V3509.
- Types are also inferred from inside `?t`, `[]t` and `[k]v`. From a function type `type{_(:t):u}`, only the return type `u` is inferred. `t` must also appear in another parameter, like `A:[]t` in `Map(F:type{_(:t):u}, A:[]t where t:type, u:type):[]u`; otherwise it is V3503.
- Different types for the same `t` are joined, so `F(1, "a")` compiles.

## Rules
| Code | Result |
|---|---|
| A type parameter that appears only in the return type, or only as a parameter of a function type | V3503. For the return type, take the type as an ordinary parameter, `Make(t:type):[]t` |
| `F(where t:type)` with no parameters | V3100. Same as above |
| `X:t` without `where` | V3506 |
| Two constraints on one type parameter | V3588 |
| Calling a `t:subtype(comparable)` function with a non-comparable type | V3509 |
| `[t]int` or `X + X` with plain `t:type` | V3509 |
| Creating a value with `t{}` | V3545 |
| `list(t:type where t:subtype(comparable)) := class` | V3588 (write `list(t:subtype(comparable))`) |
| A condition on a parameter value, `where X > 0` | V3624 (use a constrained [type](type.md)) |

- Several type parameters are allowed (`where t:type, u:type`).
- `t:subtype(comparable)` enables `=`.
- A function taking `concrete_subtype(t)` and returning `T{}` cannot be written (V3545). Hold it in a class field of a fixed type, such as `T:concrete_subtype(base)`, and create from there ([subtype](subtype.md)).
- A function receiving a class with constrained type parameters needs the same constraint in its `where` (a looser one is V3509).
- Use it for helpers independent of the element type, or to return the same type that was passed.

## Classes with a `var` field of type `t`
A class with `var Value:t` cannot be received by a `where` function.

```verse
# NG: V3552
box(t:type) := class:
    var Value:t

Read(Box:box(t) where t:type):t =
    Box.Value
```

It can be received with the type fixed, `Box:box(int)`. To support any type, use one of these.
- Take the type first: `Read(t:type, Box:box(t)):t = Box.Value`, called as `Read(int, Box)`.
- Make the code a method of `box`.
- Go through an interface without `var`: declare `Get()<reads>:t` in `reader(t:type) := interface:`, implement it in `box`, and receive `Reader:reader(t) where t:type`.

## Observed behaviour
- A generic function and class behave the same in a UEFN live session (v44.10).

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Works for any element type and keeps it in the result
FirstOf(A:[]t where t:type)<decides><transacts>:t =
    A[0]

# Comparison needs the comparable constraint
CountOf(A:[]t, V:t where t:subtype(comparable))<transacts>:int =
    Found := for (X : A, X = V):
        X
    Found.Length
```

## Related
- [type](type.md) / [subtype](subtype.md) / [comparable](comparable.md)
- [Class and type design](../uefn/01_VerseLanguage/ClassAndTypeDesign.md)
