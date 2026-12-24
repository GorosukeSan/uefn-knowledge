# fort_ability_attribute

> Summary: The values an ability can change. Goes into `Attribute` of [fort_attribute_modifier](../fort_attribute_modifier/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
| Value | What changes |
| --- | --- |
| `MaxHealth` | Maximum health |
| `MaxShields` | Maximum shield |
| `Speed` | Movement speed |
| `Gravity` | Gravity |

There is no entry for attack power or jump height (as of v44.10). The enum is `<open>` and may grow, so include a `_` line in a `case`.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_attribute<native><public> := enum<open>:
    MaxHealth
    MaxShields
    Speed
    Gravity
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)
