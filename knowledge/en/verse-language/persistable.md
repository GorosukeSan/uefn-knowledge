# persistable (types that can be saved)

> Summary: `<persistable>` marks a type that can go into save data; put it on a class, struct or enum. In UEFN a class must be `<final>` and cannot have var fields.
> Applies to: UEFN v44.10 | Confidence: Standalone-verified

## Syntax
```verse
# fragment
profile := class<final><persistable>:
score := struct<persistable>:
level := enum<persistable>:
```

## Where it can be used
| Place | Allowed |
|---|---|
| class, struct, enum | Yes |
| interface | No (V3596) |
| Parametric class or struct | No (V3502) |

## Rules
| Requirement | When violated |
|---|---|
| A class is `<final>` | V3663 (checked in a UEFN v44.10 build) |
| Not `<unique>` | V3664 |
| No parent class or interface | V3665 |
| No var fields | V3662 |
| Field types are persistable | V3662 (any, rational, non-persistable classes and enums are not allowed) |

- Usable types: logic, int, float, string, char, arrays, maps, option, tuple, persistable class / struct / enum.
- After publishing, fields cannot be removed or retyped. A class can gain fields with defaults; a struct cannot.
- `enum<open><persistable>` can gain values; a closed one cannot.
- The storage is a module-level `var` of `weak_map(player, t)` ([weak_map](weak_map.md)).
- int is stored as 64 bits.
- Do not put it on runtime-only state: it cannot be removed after publishing.

## Samples
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }

rank := enum<open><persistable>:
    Beginner
    Expert

profile_data := class<final><persistable>:
    Version:int = 1
    Coins:int = 0
    Rank:rank = rank.Beginner
    Owned:[]string = array{}
```

## Common mistakes
- Giving it var fields.
- Building save data as a struct, so no fields can be added later.

## Related
- [final](final.md) / [unique](unique.md) / [open_closed](open_closed.md)
- [Requirements of persistable types](../uefn/01_VerseLanguage/PersistableTypeRules.md)
