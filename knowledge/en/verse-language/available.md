# @available

> Summary: `@available` shows a definition only to islands uploaded at a given version or later. It appears in the digests but user code cannot apply it.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment (as seen in a digest; you cannot write this)
@available {MinUploadedAtFNVersion := 4400}
```

## Where it can be used
- Classes, structs, data, functions, enums and enumerators, interfaces, attributes, type aliases, modules and so on (`Source-read`).

## Rules
- Writing it yourself is V3593 (invalid access). Without `using { /Verse.org/Native }` it is V3506.
- The value is a version number: 4300 means v43.00.
- For islands that do not qualify, the name behaves as if it did not exist, which avoids clashes with your own definitions ([name resolution and modules](../uefn/01_VerseLanguage/NameResolutionAndModules.md)).
- A version on an abstract function or override that contradicts the type or parent is V3700 / V3703 (`Source-read`).
- When an API from the digest seems to be missing, check the island's upload version and `@available`.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

version_demo_device := class(creative_device):
    # Ordinary code never needs this attribute
    OnBegin<override>()<suspends>:void =
        Print("available APIs are filtered by the upload version")
```

## Common mistakes
- Trying to use it to version your own API.

## Related
[experimental](experimental.md) / [deprecated](deprecated.md) / [NameResolutionAndModules](../uefn/01_VerseLanguage/NameResolutionAndModules.md)
