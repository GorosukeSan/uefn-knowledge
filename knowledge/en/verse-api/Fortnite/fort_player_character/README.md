# fort_player_character

> Summary: The entity prefab to customize a player character
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# The entity prefab to customize a player character
fort_player_character<native><public> := class<concrete>(entity):
    # Provides the icon representing this character in developer-facing UI.
    IconComponent<native><public>:icon_component = external {}

    # Provides the name and descriptions representing this character in developer-facing UI.
    DescriptionComponent<native><public>:description_component = external {}

    # Enables possession and control of this character.
    PossessableComponent<native><public>:possessable_component = external {}

    # Core locomotion for the character, which includes ground movement and falling.
    LocomotionComponent<native><public>:fort_locomotion_component = external {}

    # Grants the character the ability to traverse water at the surface.
    SwimComponent<native><public>:fort_swim_component = external {}

    # Grants a vertical launch.
    JumpComponent<native><public>:fort_jump_component = external {}

    # Grants Sprint: a raised movement speed sustained by energy.
    SprintComponent<native><public>:fort_sprint_component = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Faces the owner's camera direction, or a target when locked. Remove to face the movement direction.
    StrafeComponent<native><public>:fort_strafe_component = external {}

    # Grants a crouched stance with a reduced movement speed and collision profile.
    CrouchComponent<native><public>:fort_crouch_component = external {}

    # Grants a momentum-preserving slide out of a run.
    SlideComponent<native><public>:fort_slide_component = external {}

    # Grants an amplified vertical and horizontal launch when jumping from a ledge while sprinting.
    BoostedJumpComponent<native><public>:fort_boosted_jump_component = external {}

    # Grants traversal over low obstacles without loss of forward speed.
    HurdleComponent<native><public>:fort_hurdle_component = external {}

    # Grants traversal onto ledges above hurdle height.
    MantleComponent<native><public>:fort_mantle_component = external {}

    # Grants a deployable glider providing steerable, speed-limited descent.
    GlideComponent<native><public>:fort_glide_component = external {}

    # Grants controlled free-fall.
    SkydiveComponent<native><public>:fort_skydive_component = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Grants a downed state in place of elimination, providing reduced-speed crawling and a revive window for teammates.
    DownButNotOutComponent<native><public>:fort_down_but_not_out_component = external {}

    @available {MinUploadedAtFNVersion := 4400}
    # Holds the cosmetics applied to the character, one per cosmetic category. Without a cosmetic, the character keeps the player's own look.
    CosmeticLoadoutComponent<native><public>:(/UnrealEngine.com:)Characters.Cosmetics.cosmetic_loadout_component = external {}
```

- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `IconComponent` | `IconComponent<native><public>:icon_component = external {}` | Provides the icon representing this character in developer-facing UI. |
| `DescriptionComponent` | `DescriptionComponent<native><public>:description_component = external {}` | Provides the name and descriptions representing this character in developer-facing UI. |
| `PossessableComponent` | `PossessableComponent<native><public>:possessable_component = external {}` | Enables possession and control of this character. |
| `LocomotionComponent` | `LocomotionComponent<native><public>:fort_locomotion_component = external {}` | Core locomotion for the character, which includes ground movement and falling. |
| `SwimComponent` | `SwimComponent<native><public>:fort_swim_component = external {}` | Grants the character the ability to traverse water at the surface. |
| `JumpComponent` | `JumpComponent<native><public>:fort_jump_component = external {}` | Grants a vertical launch. |
| `SprintComponent` | `SprintComponent<native><public>:fort_sprint_component = external {}` | Grants Sprint: a raised movement speed sustained by energy. |
| `StrafeComponent` | `StrafeComponent<native><public>:fort_strafe_component = external {}` | Faces the owner's camera direction, or a target when locked. Remove to face the movement direction. |
| `CrouchComponent` | `CrouchComponent<native><public>:fort_crouch_component = external {}` | Grants a crouched stance with a reduced movement speed and collision profile. |
| `SlideComponent` | `SlideComponent<native><public>:fort_slide_component = external {}` | Grants a momentum-preserving slide out of a run. |
| `BoostedJumpComponent` | `BoostedJumpComponent<native><public>:fort_boosted_jump_component = external {}` | Grants an amplified vertical and horizontal launch when jumping from a ledge while sprinting. |
| `HurdleComponent` | `HurdleComponent<native><public>:fort_hurdle_component = external {}` | Grants traversal over low obstacles without loss of forward speed. |
| `MantleComponent` | `MantleComponent<native><public>:fort_mantle_component = external {}` | Grants traversal onto ledges above hurdle height. |
| `GlideComponent` | `GlideComponent<native><public>:fort_glide_component = external {}` | Grants a deployable glider providing steerable, speed-limited descent. |
| `SkydiveComponent` | `SkydiveComponent<native><public>:fort_skydive_component = external {}` | Grants controlled free-fall. |
| `DownButNotOutComponent` | `DownButNotOutComponent<native><public>:fort_down_but_not_out_component = external {}` | Grants a downed state in place of elimination, providing reduced-speed crawling and a revive window for teammates. |
| `CosmeticLoadoutComponent` | `CosmeticLoadoutComponent<native><public>:(/UnrealEngine.com:)Characters.Cosmetics.cosmetic_loadout_component = external {}` | Holds the cosmetics applied to the character, one per cosmetic category. Without a cosmetic, the character keeps the player's own look. |

## Behavior in the editor
(Unverified)
