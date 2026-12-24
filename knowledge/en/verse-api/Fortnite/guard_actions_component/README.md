# guard_actions_component
> Summary: Makes a guard NPC attack, crouch, jump, roam and more. Moving comes from [npc_actions_component](../npc_actions_component/README.md), which it inherits.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## When to use it
It is only for NPCs of the guard type. On a Custom NPC the calls report no error and simply do nothing. If nothing happens, check the type in the NPC definition first.

## How to use it
A guard that roams its post, and approaches and attacks when it notices an enemy.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

post_guard_behavior := class(npc_behavior):
    # Radius of the post (cm)
    @editable
    PostRadius:float = 1000.0

    OnBegin<override>()<suspends>:void =
        if:
            Npc := GetAgent[]
            Actions := Npc.GetComponent[guard_actions_component]
            Awareness := Npc.GetComponent[guard_awareness_component]
        then:
            Post := Npc.GetGlobalTransform().Translation
            Actions.Tether(Post, PostRadius)
            loop:
                # Roam until it notices someone
                if (Threat := Awareness.PrimaryThreat?):
                    Fight(Actions, Threat.Target)
                else:
                    race:
                        Awareness.PrimaryThreatChangeEvent.Await()
                        Actions.RoamAround()
                Sleep(0.5)

    Fight(Actions:guard_actions_component, Enemy:entity)<suspends>:void =
        Approach := Actions.MoveInRangeToAttack()
        if (Approach.GetSuccess[]):
            Actions.Attack(Enemy)
```

`RoamAround` and `Attack` do not return until they finish. In a `race` with "noticed an enemy", roaming is cut short at that moment.

## Behavior and notes
### Always tether before roaming
`RoamAround` takes no range. Unless you set a center and radius (cm) with `Tether` first, the guard walks off without limit.

### It attacks only what it has noticed
`Attack` fails for a target that has not been detected. Calling `MoveInRangeToAttack` instead does not help, because it approaches the current target and fails in the same way when there is none. Come closer with `NavigateTo` and let the guard notice first.

### Reading the result
Every action returns `result(void, ai_action_error_type)`, with three reasons for failure: failed while running, cancelled, or not allowed to start. `Crouch` never ends by itself, so limit it with a `race` or call `StandUp`.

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
| Function | Description |
| --- | --- |
| `RoamAround` | Roams around the current position. `Tether` sets the range. |
| `Tether` | Ties the guard to a position or entity within a radius (cm). |
| `Untether` | Releases the tether. |
| `Attack` | Attacks a target it has detected. |
| `MoveInRangeToAttack` | Moves close enough to attack the current target. |
| `Revive` | Revives a target. |
| `Crouch` | Crouches. Does not end until interrupted. |
| `StandUp` | Stands up. |
| `Jump` | Jumps. |
| `Slide` | Slides. |
| `PlayRandomEmote` | Plays a random emote from its set. |

## Related
- [NPC spawners and control](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)
- [guard_awareness_component (what it noticed)](../guard_awareness_component/README.md)
