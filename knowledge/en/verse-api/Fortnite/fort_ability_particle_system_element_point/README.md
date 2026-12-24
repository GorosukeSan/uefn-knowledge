# fort_ability_particle_system_element_point

> Summary: A part that plays particles once at a set time in an ability.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Use it for particles you fire and forget, such as a landing impact or a cue that the ability started. For particles that keep going until you stop them, use [particle_system_element_span](../fort_ability_particle_system_element_span/README.md). For a looping asset the span is safer, because it has an end.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_particle_system_element_point<native><public> := class(fort_ability_timeline_element_point):
    @editable {}
    ParticleSystem<native><public>:particle_system = external {}

    @editable {}
    var ParticleAttachment<native><public>:fort_ability_attach_socket = external {}
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `ParticleSystem` | `particle_system` | The particles to play. |
| `ParticleAttachment` | `fort_ability_attach_socket` | The body part ([fort_ability_attach_socket](../fort_ability_attach_socket/README.md)). |

## Related
- [fort_template_ability](../fort_template_ability/README.md)
