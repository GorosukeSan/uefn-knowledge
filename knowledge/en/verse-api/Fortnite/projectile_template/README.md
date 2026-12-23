# projectile_template

> Summary: Base entity for a spawnable projectile.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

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
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ProjectileComponent` | `ProjectileComponent<native><public>:?fort_projectile_component = external {}` | Projectile component required to define the behavior of the projectile. Can be changed in derived entities. |
