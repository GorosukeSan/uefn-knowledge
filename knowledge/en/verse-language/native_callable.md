# native_callable (functions called by the engine)

> Summary: `<native_callable>` marks a Verse implementation that the engine (C++) calls. Users cannot add it, but use it in effect when overriding `OnBegin` and the like.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
The digest form (not writable by users) and the user-side override.

```verse
# fragment
OnBegin<native_callable><public>()<suspends>:void = external {}

OnBegin<override>()<suspends>:void =
```

## Where it can be used
- Functions (Epic's code only; Source-read).

## Rules
- Writing it on a user function gives V3593 and V3553.
- 96 places in the v44.10 digest, including `OnBegin` / `OnEnd` of `creative_device`, `OnBegin` / `OnEnd` of NPCs and `AbilityPoint` of timelines.
- Override without writing specifiers; the mark is inherited. Restating an access specifier is V3650.
- Since the body is in Verse, the digest shows `= external {}`.
- Some declarations carry `<native><native_callable>` (for example `CanActivate`).
- Coroutines spawned in `OnEnd` may not run (digest comment).
- A method with this mark is one you override to add your logic. Call order and timing are not covered here.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }

hello_device := class(creative_device):
    # Called by the engine; the specifier is inherited
    OnBegin<override>()<suspends>:void =
        Print("begin")
```

## Common mistakes
- Writing `<public>` or `<native_callable>` on the override.

## Related
- [native](native.md) / [override](override.md) / [suspends](suspends.md) / [external](external.md)
