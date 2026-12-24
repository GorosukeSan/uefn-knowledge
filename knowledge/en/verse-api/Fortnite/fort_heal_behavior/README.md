# fort_heal_behavior

> Summary: Decides whether an ability's healing restores health or shield.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Set it in `Behavior` of [fort_ability_heal_point](../fort_ability_heal_point/README.md). Use `Health` for something like a bandage, `Shield` for something like a shield potion, and `EffectiveHealth` when it is not limited to one of them.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_heal_behavior<native><public> := enum<open>:
    EffectiveHealth
    Health
    Shield
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)
