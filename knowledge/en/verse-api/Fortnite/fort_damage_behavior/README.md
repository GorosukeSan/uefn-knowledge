# fort_damage_behavior

> Summary: Decides whether an ability's damage reduces health or shield.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Set it in `Behavior` of [fort_ability_damage_point](../fort_ability_damage_point/README.md). `EffectiveDamage` does not single out either one, `Health` is health only, and `Shield` is shield only. The last two let you build a shield breaker or a poison that ignores shields.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_damage_behavior<native><public> := enum<open>:
    EffectiveDamage
    Health
    Shield
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)
