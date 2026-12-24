# projectile_template

> Summary: The base entity for a projectile prefab. It comes with a [fort_projectile_component](../fort_projectile_component/README.md).
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Make a prefab from it in the editor and add a mesh or particles. Set that as `Projectile` on the ability part [fort_ability_projectile_point](../fort_ability_projectile_point/README.md) and you can fire it.

A subclass written only in Verse, `fire_ball := class<concrete>(projectile_template){}`, works too. Placing it in the scene does not make it fly.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
# Base entity for a spawnable projectile.
projectile_template<native><public> := class<concrete>(entity):
    # Projectile component required to define the behavior of the projectile. Can be changed in derived entities.
    ProjectileComponent<native><public>:?fort_projectile_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ProjectileComponent` | `?fort_projectile_component` | The component that controls its motion. Unwrap it with `?`. |
