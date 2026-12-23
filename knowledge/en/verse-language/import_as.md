# @import_as

> Summary: `@import_as` tells which engine-side type a digest type stands for. You cannot apply it.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment (as seen in a digest; you cannot write this)
@import_as("/Script/...")
```

## Where it can be used
- Classes, structs, enums, interfaces and modules (per its digest declaration).

## Rules
- Writing it yourself is V3593 (V3506 without `using { /Verse.org/Native }`).
- The argument is the engine type path, a hint for finding the original type when reading a digest.
- It appears on ability and minimap related types, `rotation` and others.
- The targets are mostly `<native>` `struct<concrete>` or `enum<open>` types.

## Samples
(type-checked, v44.10)
```verse
using { /Fortnite.com/Devices }
using { /Verse.org/Simulation }
using { /UnrealEngine.com/Temporary/Diagnostics }

import_as_demo_device := class(creative_device):
    # User code only uses the types; it never applies the attribute
    OnBegin<override>()<suspends>:void =
        Print("import_as appears only in digests")
```

## Common mistakes
- Copying a digest declaration into your code together with the attribute.

## Related
[native](native.md) / [epic_internal](epic_internal.md)
