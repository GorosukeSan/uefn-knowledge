# @deprecated

> Summary: `@deprecated` marks a definition that should no longer be used. You see it in the digests but cannot apply it. Using such a definition gives warning V2009 with the migration message.
> Applies to: UEFN v44.10

## Syntax
```verse
# fragment (as seen in a digest; you cannot write this)
@deprecated
@deprecated {Message := "Use ... instead."}
```

## Where it can be used
- Classes, structs, data, functions, enums and enumerators, interfaces, attributes, type aliases, modules.

## Rules
- Writing it yourself is V3593.
- Code using a deprecated definition compiles, with warning V2009 and the `Message` text.
- `Message` is optional. A definition with a discontinuation version (`DiscontinuedAtFNVersion`) becomes an error from that version on, and then `Message` is required.
- The replacement is named in `Message`.
- In the compiler source, changing deprecation in an override reports V3706.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Fortnite.com/Marketplace }
using { /Verse.org/Simulation }

deprecated_demo_device := class(creative_device):
    # Still compiles; move to what its Message names
    OldPrice()<transacts>:price_vbucks =
        MakePriceVBucks(100.0)

    OnBegin<override>()<suspends>:void =
        Price := OldPrice()
```

## Common mistakes
- Ignoring the warning until the definition is discontinued.

## Related
[experimental](experimental.md) / [available](available.md) / [PublishCompatibilityRules](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
