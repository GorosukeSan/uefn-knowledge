# epic_internal

> Summary: `<epic_internal>` is the access specifier reserved for Epic's own code. You cannot write it; when a digest shows it, that operation is not available to you.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment (as seen in a digest; you cannot write this)
name<public> := class<epic_internal>(parent):
```

## Rules
| Action | Result |
|---|---|
| Writing `<epic_internal>` on your definition | V3593 |
| Using a function or value that has it | V3593 |
| Receiving a `class<epic_internal>` type as a parameter or field type | Compiles (e.g. `agent`) |
| Creating it, as in `agent{}` | V3593 |
| Deriving from it | V3593 |

- For many types the type itself is `<public>` and only construction is `<epic_internal>`.
- Members of one type can have different access, so check the function you want to use.
- The `@experimental`, `@deprecated` and `@available` attributes have this access too, so you cannot apply them.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

epic_internal_demo_device := class(creative_device):
    # You can receive an agent but cannot create one
    Forward(Who:agent)<computes>:agent =
        Who

    OnBegin<override>()<suspends>:void =
        for (Player : GetPlayspace().GetPlayers()):
            Target := Forward(Player)
            Print("forwarded")
```

## Common mistakes
- Trying to derive from a `class<epic_internal>` type.
- Assuming everything in a `<public>` type is usable.

## Related
[public](public.md) / [internal](internal.md) / [private](private.md) / [native](native.md)
