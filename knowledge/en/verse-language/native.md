# native (declarations implemented by the engine)

> Summary: `<native>` marks declarations whose body lives in the engine (C++). User code cannot use it (V3593 and V3553). It is a landmark when reading digests.
> Applies to: UEFN v44.10

## Syntax
This is how it appears in digests. User code cannot write it.

```verse
# fragment
Sleep<native><public>(Seconds:float)<suspends>:void
player<native><public> := class<unique><epic_internal>(agent):
```

## Where it can be used
- class, struct, interface, enum and its members, functions, data (Epic's code only).

## Rules
| Code | Result |
|---|---|
| `<native>` on a user function | V3593 and V3553 |
| `class<native>` | V3593 / V3596 / V3553 |
| Overriding a method of a native class | Override without writing the specifier |

The compiler source also has constraints for the side that writes the digest: a native function with a body (V3597), a native class whose parent is not native (V3562), a non-native struct member in a native class (V3563), a non-native struct in a native function's parameters or return (V3564). User code cannot write `<native>`, so you never meet them.

- `<native>` only means "implemented in C++". Whether you can call it depends on the access specifier.
- It is the most frequent specifier in the v44.10 digest (1,885 places).
- You cannot read the Verse body of a native function, so confirm its behaviour by running it.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

# Calling a native function is ordinary use
Wait()<suspends>:void =
    Sleep(0.5)
```

## Common mistakes
- Copying a digest declaration including `<native>`.
- Assuming `<native>` means you cannot call it.

## Related
- [native_callable](native_callable.md) / [epic_internal](epic_internal.md) / [external](external.md)
