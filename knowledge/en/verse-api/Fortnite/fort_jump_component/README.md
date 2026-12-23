# fort_jump_component

> Summary: Component encapsulating jumping settings to drive Fortnite movement settings
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Component encapsulating jumping settings to drive Fortnite movement settings
fort_jump_component<native><public> := class<final_super><epic_internal>(component, enableable):
    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {10000.000000}}
    # Initial vertical velocity applied when the pawn jumps, in cm/s.
    var<private> JumpVelocity<native><public>:float = external {}

    SetJumpVelocity<native><public>(NewJumpVelocity:float)<transacts>:void

    @editable_number(float) {MinValue := option {0.000000}; MaxValue := option {3600.000000}}
    # The max time between jumps, sequencing through values in the JumpChainVelocityScalars.
    var<private> JumpChainInterval<native><public>:float = external {}

    SetJumpChainInterval<native><public>(NewJumpChainInterval:float)<transacts>:void

    @editable
    # Penalty applied to the `JumpVelocity` when jumping in quick succession. Index 0 is the first jump.
    var<private> JumpChainVelocityScalars<native><public>:[]float = external {}

    SetJumpChainVelocityScalars<native><public>(NewJumpChainVelocityScalars:[]float)<transacts>:void

    JumpEvent<native><public>:listenable(entity) = external {}

    Enable<native><override>():void

    Disable<native><override>():void

    IsEnabled<native><override>()<transacts><decides>:void
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `JumpVelocity` `@editable` | `var<private> JumpVelocity<native><public>:float = external {}` | Initial vertical velocity applied when the pawn jumps, in cm/s. |
| `JumpChainInterval` `@editable` | `var<private> JumpChainInterval<native><public>:float = external {}` | The max time between jumps, sequencing through values in the JumpChainVelocityScalars. |
| `JumpChainVelocityScalars` `@editable` | `var<private> JumpChainVelocityScalars<native><public>:[]float = external {}` | Penalty applied to the `JumpVelocity` when jumping in quick succession. Index 0 is the first jump. |
| `JumpEvent` | `JumpEvent<native><public>:listenable(entity) = external {}` |  |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetJumpVelocity](SetJumpVelocity.md) |  |
| [SetJumpChainInterval](SetJumpChainInterval.md) |  |
| [SetJumpChainVelocityScalars](SetJumpChainVelocityScalars.md) |  |
| [Enable](Enable.md) |  |
| [Disable](Disable.md) |  |
| [IsEnabled](IsEnabled.md) |  |

## Behavior in the editor
- Partially verified (v43.12, in the editor): `The character's fort_jump_component: IsEnabled → Disable → Enable, SetJumpVelocity` → `no component`
- Partially verified (v43.12, in the editor): `Find fort_jump_component among the player's descendants, IsEnabled → Disable → Enable` → `none`

## Notes
- In the editor (v43.12), this component was not attached anywhere: not to the player's character entity, not to the player entity, and not anywhere in the whole simulation. The default character did not use it in that version. Whether it takes effect if you `AddComponents` it yourself, or is meant only for a specific feature, is unverified.
- In a record from `v44.10`, the default character entity had this component (checked with one player).
