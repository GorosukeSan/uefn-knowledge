# external

> Summary: `external {}` is a placeholder body in the digests meaning "implemented elsewhere". You cannot write it in your own `.verse` files (V3558).
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment (as seen in a digest; do not write this)
name<native><public>(args):return_type = external {}
var name<native><public>:type = external {}
```

## Rules
- It is V3558 anywhere: constants, function bodies, class methods.
- A digest's `external {}` tells you neither the implementation nor the default value; `message` field defaults are shown this way too ([LocalizedMessages](../uefn/01_VerseLanguage/LocalizedMessages.md)).
- `external` cannot be used as a definition name (V3514).

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

external_demo_device := class(creative_device):
    # A stub returns a real value instead of external {}
    NotImplementedYet()<computes>:int =
        0

    OnBegin<override>()<suspends>:void =
        Print("stub={NotImplementedYet()}")
```

## Common mistakes
- Copying a digest declaration together with `external {}` (V3558).
- Using it to mark "not written yet"; return a placeholder value or use `Err()`.
- Copying `<native>` along with it.

## Related
[module](module.md) / [interface](interface.md) / [native](native.md)
