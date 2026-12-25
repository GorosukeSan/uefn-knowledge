# @experimental

> Summary: `@experimental` marks experimental APIs in the digests; you cannot apply it. Code using them type-checks, but an island that uses them cannot be published.
> Applies to: UEFN v44.10

## Syntax
```verse
# As seen in a digest; you cannot write this
@experimental
```

## Where it can be used
- Classes, structs, data, functions, enums and enumerators, interfaces, type aliases, attributes, modules.

## Rules
- Writing it yourself is V3593.
- Code using an experimental API type-checks. An island that uses experimental features cannot be published. In the v44.00 release notes, Scene Graph Input, `timer` and others are still experimental and unavailable to published islands.
- Such APIs can be removed or renamed without notice and often change shape when released.
- The marker changes between versions, so check the digest of the version you use.
- Keep parts that depend on them separable ([publish compatibility](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)).

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

experimental_demo_device := class(creative_device):
    # Before publishing, check the digest for @experimental on the APIs you use
    OnBegin<override>()<suspends>:void =
        Print("check the digest before publishing")
```

## Common mistakes
- Assuming a successful type check means the island can be published.

## Related
[available](available.md) / [deprecated](deprecated.md) / [Compatibility rules after publishing](../uefn/01_VerseLanguage/PublishCompatibilityRules.md)
