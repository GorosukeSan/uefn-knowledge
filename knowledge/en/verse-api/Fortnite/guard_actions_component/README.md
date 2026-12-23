# guard_actions_component

> Summary: Fortnite Guards AI actions management
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite Guards AI actions management
guard_actions_component<native><public> := class<final_super><epic_internal>(npc_actions_component):
    # Roam around the current position. Use 'Tether' to specify the radius; otherwise, the Fortnite guard will roam anywhere.
    RoamAround<native><public>(?MovementType:movement_type = external {})<suspends>:result(void, ai_action_error_type)

    # Move in range to attack the current target.
    MoveInRangeToAttack<native><public>()<suspends>:result(void, ai_action_error_type)

    # Change stance to crouch. Will never complete unless interrupted.
    Crouch<native><public>()<suspends>:result(void, ai_action_error_type)

    # Go back to standing.
    StandUp<native><public>()<suspends>:result(void, ai_action_error_type)

    # Trigger a jump.
    Jump<native><public>()<suspends>:result(void, ai_action_error_type)

    # Trigger a slide.
    Slide<native><public>()<suspends>:result(void, ai_action_error_type)

    # Play a random emote from the character emotes bank.
    PlayRandomEmote<native><public>()<suspends>:result(void, ai_action_error_type)

    # Revive the specified target.
    Revive<native><public>(Target:entity)<suspends>:result(void, ai_action_error_type)

    # Attack the target. The target must have been detected.
    Attack<native><public>(Target:entity)<suspends>:result(void, ai_action_error_type)

    # Tether the NPC to a position.
    #  'Radius' is in centimeters.
    Tether<native><public>(Location:(/Verse.org/SpatialMath:)vector3, Radius:float):void

    # Tether the NPC to an entity.
    #  'Radius' is in centimeters.
    Tether<native><public>(Target:entity, Radius:float):void

    # Untether the NPC.
    Untether<native><public>():void
```

- `@available {MinUploadedAtFNVersion := 3900}` (usable in projects uploaded with v39.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [RoamAround](RoamAround.md) | Roam around the current position. Use 'Tether' to specify the radius; otherwise, the Fortnite guard will roam anywhere. |
| [MoveInRangeToAttack](MoveInRangeToAttack.md) | Move in range to attack the current target. |
| [Crouch](Crouch.md) | Change stance to crouch. Will never complete unless interrupted. |
| [StandUp](StandUp.md) | Go back to standing. |
| [Jump](Jump.md) | Trigger a jump. |
| [Slide](Slide.md) | Trigger a slide. |
| [PlayRandomEmote](PlayRandomEmote.md) | Play a random emote from the character emotes bank. |
| [Revive](Revive.md) | Revive the specified target. |
| [Attack](Attack.md) | Attack the target. The target must have been detected. |
| [Tether](Tether.md) | Tether the NPC to a position. 'Radius' is in centimeters. |
| [Untether](Untether.md) | Untether the NPC. |

## Notes
- Because of `epic_internal`, user code cannot inherit from or create it.
