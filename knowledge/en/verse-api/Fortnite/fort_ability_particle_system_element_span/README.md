# fort_ability_particle_system_element_span

> Summary: fort_ability_particle_system_element_span
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_particle_system_element_span<native><public> := class<concrete>(fort_ability_timeline_element_span):
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ParticleSystem` `@editable` | `ParticleSystem<native><public>:particle_system = external {}` |  |
| `ParticleAttachment` `@editable` | `var ParticleAttachment<native><public>:fort_ability_attach_socket = external {}` |  |
