# fort_player_character

> Summary: The prefab to start from when you customize the player character. It comes with the components for moving, jumping, cosmetics and so on.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/Characters`

## How to use it
It lets you set rules for the whole island in the editor alone, such as "everyone runs faster" or "no crouching".

1. In the Content Browser, make an entity prefab based on `fort_player_character`
2. Change the values on its components. Remove a component to take that move away
3. Choose your prefab under Character Template Class in the project settings

To change things during the game, get the same components from Verse. This turns crouching off for a while.

(type-checked, v44.10)
```verse
using { /Fortnite.com/Characters }
using { /Verse.org/Simulation }

ForbidCrouchFor(Agent:agent, Seconds:float)<suspends>:void =
    if (Crouch := Agent.GetFortCharacter[].GetEntity[].GetComponent[fort_crouch_component]):
        Crouch.Disable()
        defer:
            Crouch.Enable()
        Sleep(Seconds)
```

## Behavior and notes
The prefab you chose is used when a player spawns or respawns. A respawn also gives the character a new `entity`, so values you changed from Verse are lost; set them again if they should last.

The table on [fort_locomotion_component](../fort_locomotion_component/README.md) shows which component covers which move.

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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `PossessableComponent` | `possessable_component` | Lets a player control the character |
| `LocomotionComponent` | `fort_locomotion_component` | Walking, running and falling |
| `SwimComponent` | `fort_swim_component` | Swimming on the surface |
| `JumpComponent` | `fort_jump_component` | Jumping |
| `SprintComponent` | `fort_sprint_component` | Sprinting on energy |
| `StrafeComponent` | `fort_strafe_component` | Keeps facing the camera direction or a locked target. Without it the character faces the way it moves |
| `CrouchComponent` | `fort_crouch_component` | Crouching |
| `SlideComponent` | `fort_slide_component` | Sliding out of a run |
| `BoostedJumpComponent` | `fort_boosted_jump_component` | The big jump off a ledge while sprinting |
| `HurdleComponent` | `fort_hurdle_component` | Vaulting low obstacles without slowing down |
| `MantleComponent` | `fort_mantle_component` | Climbing onto higher ledges |
| `GlideComponent` | `fort_glide_component` | Gliding |
| `SkydiveComponent` | `fort_skydive_component` | Skydiving |
| `DownButNotOutComponent` | `fort_down_but_not_out_component` | Going down instead of being eliminated, so teammates can revive |
| `CosmeticLoadoutComponent` | `cosmetic_loadout_component` | The cosmetics to wear. When empty, players keep their own look |

## Related
- [fort_character](../../Fortnite/fort_character/README.md)
- [Dress players in your own look](../../../uefn/03_UI_Presentation/CustomOutfitCosmetics.md)
