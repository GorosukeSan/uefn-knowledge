# Abilities (module-level value)

> Summary: Deprecated. Use `fort_self_ability_target_query` instead. All that is left here is `self_ability_target_query`, the old name of the target query that picks the user of the ability.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
There is no reason to use it in new code. `self_ability_target_query` is an alias of `fort_self_ability_target_query`, so replacing the name keeps the meaning.

`DiscontinuedAtFNVersion := 4400` in the declaration means it is discontinued from v44.00. On v44.10, just writing the name is a compile error (V3695). See [fort_template_ability](../fort_template_ability/README.md) for how to build an ability.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
@deprecated {Message := "Use `fort_self_ability_target_query` instead."; DiscontinuedAtFNVersion := 4400}
self_ability_target_query<public> := fort_self_ability_target_query
```
