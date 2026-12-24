# fort_ability_particle_system_element_span

> Summary: A part that keeps particles on a body part, such as a hand or the head, for a stretch of time. They follow the body.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
You can attach particles to a body part from Verse alone, without preparing a prefab in the editor. It suits auras, burning fists or glowing footsteps.

```verse
Aura := fort_ability_particle_system_element_span:
    ParticleSystem := Asset
    ParticleAttachment := fort_ability_attach_socket.RightHand
    BeginTime := 0.0
    EndTime := 6.0
```

Pass the project asset `NS_Foo` to `ParticleSystem` under the name `NS_Foo_asset`. [Particles on body parts](../../../uefn/02_SceneGraphDesign/AbilityParticles.md) has a full example that toggles them with a button.

## Behavior and notes
With `EndTime := 6.0` the particles disappeared after six seconds, and both hands could have them at once (v44.10). `EndTime := Inf` ends right away, so set a long time and stop with `Cancel` to keep them on.

There is no way to change color or amount while it runs (as of v44.10). To drive values, attach a `particle_system_component` to an entity instead.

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
| Field | Type | Description |
| --- | --- | --- |
| `ParticleSystem` | `particle_system` | The particles to play. |
| `ParticleAttachment` | `fort_ability_attach_socket` | The body part ([fort_ability_attach_socket](../fort_ability_attach_socket/README.md)). |
