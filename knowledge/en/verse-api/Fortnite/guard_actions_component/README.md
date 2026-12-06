# guard_actions_component

> Summary: Fortnite Guards AI actions management
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3900}
# Fortnite Guards AI actions management
guard_actions_component<native><public> := class<final_super><epic_internal>(npc_actions_component):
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
