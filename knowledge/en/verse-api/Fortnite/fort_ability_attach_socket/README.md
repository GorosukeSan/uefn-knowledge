# fort_ability_attach_socket

> Summary: Chooses the body part an ability's particles attach to.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Abilities`

## When to use it
Set it in `ParticleAttachment` of [particle_system_element_span](../fort_ability_particle_system_element_span/README.md) and the like. Particles on `LeftHand` stayed on the hand while the arm swung and through a teleport (v44.10).

The seven values in the declaration are all there is; there is no waist or back (as of v44.10). Particles turn with the bone of the part. An asset that shoots upward may go sideways on `Head`, so fix the direction in the asset.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4200}
fort_ability_attach_socket<native><public> := enum<open>:
    Root
    LeftHand
    RightHand
    Head
    Chest
    LeftFoot
    RightFoot
```

- `@available {MinUploadedAtFNVersion := 4200}` (usable in projects uploaded with v42.00 or later)
