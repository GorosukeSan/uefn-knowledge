# fort_ability_particle_system_element_span

> Summary: fort_ability_particle_system_element_span
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_particle_system_element_span<native><public> := class<concrete>(fort_ability_timeline_element_span):
    @editable {}
    ParticleSystem<native><public>:particle_system = external {}

    @editable {}
    var ParticleAttachment<native><public>:fort_ability_attach_socket = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ParticleSystem` `@editable` | `ParticleSystem<native><public>:particle_system = external {}` |  |
| `ParticleAttachment` `@editable` | `var ParticleAttachment<native><public>:fort_ability_attach_socket = external {}` |  |

## Behavior in the editor
- With Verse alone you can pass the asset and show it on a character's body part. `EndTime := Inf` finishes immediately (v44.10). → AbilityParticles
