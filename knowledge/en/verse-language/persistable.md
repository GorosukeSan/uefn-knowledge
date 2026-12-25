# persistable (types that can be saved)

> Summary: `<persistable>` marks a type that can go into save data; put it on a class, struct or enum. In UEFN a class must be `<final>` and cannot have var fields.
> Applies to: UEFN v44.10

## Syntax
```verse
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
| A class is `<final>` | V3663 (UEFN build, v44.10) |
| Not `<unique>` | V3664 |
| No parent class or interface | V3665 |
| No var fields | V3662 |
| Field types are persistable | V3662 (any, rational, non-persistable classes and enums are not allowed) |
| Defaults do not call functions | V3582 |

- `<concrete>`, methods, `<private>` fields, fields without a default, computed defaults such as `1 + 2`, and an option of the class itself (`?profile`) are allowed.
- Persistable classes cannot be compared with `=` (V3509), because they cannot be `<unique>`. Structs can.
- The compiler of UE6 in development also accepts classes without `<final>` and classes with a persistable parent.

### Field types
| Type | Can be saved |
|---|---|
| logic, int, float, char, char32, string | Yes |
| Ranged int and float (`type{_X:int where ...}`) | Yes |
| Array, map, option, tuple | When the contents can be saved |
| class, struct, enum with `<persistable>` | Yes |
| class, struct, enum without `<persistable>` | No |
| rational, any, comparable | No |
| `void` | Not as a field by itself. Wrapped, as in `?void` or `[]void`, it compiles |
| `player`, `agent`, `entity`, `message`, interfaces | No |
| Functions, types, `weak_map` | No |

A field of a type that cannot be saved is V3662; except for `void`, wrapping it, as in `?agent`, makes no difference.

### Changes after publishing
| Change | Allowed |
|---|---|
| Add a field with a default to a class | Yes |
| Add a field without a default to a class | No |
| Add a field to a struct (even with a default) | No |
| Remove a field from a class or struct | No |
| Change a field's type (including `int` to `?int` or `[]int`) | No (V3645) |
| Add / remove a value of an open enum | Yes / no |
| Add / remove a value of a closed enum (one without `<open>`) | No / no |
| Add a new persistable type or a `weak_map` for saving | Yes |
| Remove a `weak_map` for saving, or change its value type | No |

To change a type, keep the old field and add a new one with another name and a default.

- The storage is a module-level `var` of `weak_map(player, t)` ([weak_map](weak_map.md)).
- int is stored as 64 bits.
- Do not put it on runtime-only state. It cannot be removed from a type that is used for saving: the `var` that stores it becomes V3502, a field of that type V3662.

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
