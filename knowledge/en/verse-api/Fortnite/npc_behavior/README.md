# npc_behavior

> Summary: The base class for writing how an NPC acts in Verse. `OnBegin` is called for each NPC that appears, and patrols, shopkeeping and other actions go there.
> Applies to: UEFN v44.10 | Module: `/Fortnite.com/AI`

## When to use it
Inherit from it to give NPCs from an NPC spawner your own behavior. After writing the class, assign it in one of two places.

- The NPC character definition asset. Every NPC from that definition acts this way
- The settings of an `npc_spawner_device`. Only NPCs from that spawner act this way

Unlike a device, it is not placed in the level. `OnBegin` is called once for each NPC that appears, for that NPC.

## How to use it
This NPC visits marked posts in turn and pauses at each one.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /Fortnite.com/Devices }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SpatialMath }

# Mark for objects placed at the posts
post_tag<public> := class(tag){}

post_guard_behavior := class(npc_behavior):

    # Seconds to stay at each post
    StaySeconds:float = 3.0

    OnBegin<override>()<suspends>:void =
        Posts := for (Found : Self.FindCreativeObjectsWithTag(post_tag), Post := creative_object[Found]):
            Post.GetGlobalTransform().Translation
        if (Actions := GetEntity[].GetComponent[npc_actions_component], Posts.Length > 0):
            Patrol(Actions, Posts)

    Patrol(Actions:npc_actions_component, Posts:[]vector3)<suspends>:void =
        loop:
            for (Post : Posts):
                Actions.NavigateTo(MakeNavigationTarget(Post), ?ReachRadius := 100.0)
                # Also waits after a failed move, so the loop never spins
                Actions.Idle(?Duration := StaySeconds)
```

Add `post_tag` as a Verse tag to a prop or another object at each post. You do not pick placed objects one by one with `@editable`. Marking an object is enough to make it a destination.

Walking is done by `npc_actions_component` on the `entity` of the NPC, which you get from `GetEntity[]`.

## Behavior and notes
- `GetAgent[]` and `GetEntity[]` can fail, so call them in the condition of an `if`. For the position, continue to the character with `GetAgent[].GetFortCharacter[]`.
- `OnEnd` is called when the NPC goes away. It is not `<suspends>`, so it cannot wait. Use it for quick cleanup, such as removing things the NPC created.
- `FindCreativeObjectsWithTag` works only while the NPC is running. Called earlier, it finds nothing. Pass the type of the tag (`post_tag`). The form that takes `post_tag{}` is deprecated.
- Assign a class even to NPCs that do nothing, with just `Sleep(Inf)` in `OnBegin`. Without one, other code cannot get the components on the NPC's `entity` ([using NPC spawners](../../../uefn/04_Gameplay_Platform/NpcSpawnerDevices.md)).

## Declaration
```verse
# Inherit from this to create a custom NPC behavior.
# The npc_behavior can be defined for a character in a CharacterDefinition asset, or in a npc_spawner_device.
npc_behavior<native><public> := class<abstract>:
    # This function is called when the NPC is added to the simulation.
    OnBegin<native_callable><public>()<suspends>:void = external {}

    # This function is called when the NPC is removed from the simulation.
    OnEnd<native_callable><public>():void = external {}

    # Returns the agent associated with this behavior.
    GetAgent<native><public>()<transacts><decides>:agent

    # Returns the entity associated with this behavior.
    GetEntity<native><public>()<transacts><decides>:entity
```

Extension function:

```verse
# Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find anything if called on an `npc_behavior` that is not simulating.
(InNPCBehavior:npc_behavior).FindCreativeObjectsWithTag<native><public>(tag_type:castable_subtype(tag))<transacts>:generator(creative_object_interface)

@available {MinUploadedAtFNVersion := 3300}
@deprecated {Message := "Use the overload that takes a tag type instead of a tag instance."}
# DEPRECATED - use corresponding extension methods that takes a tag type instead of a tag instance.
# Generates a `creative_object_interface` for every creative object that has been marked with the specified `Tag`. Will not find anything if called on an `npc_behavior` that is not simulating.
(InNPCBehavior:npc_behavior).FindCreativeObjectsWithTag<native><public>(Tag:tag)<transacts>:generator(creative_object_interface)
```

## Functions
| Function | Description |
| --- | --- |
| `OnBegin` | Called once when the NPC appears. It may wait. |
| `OnEnd` | Called when the NPC goes away. |
| `GetAgent` | The `agent` of this NPC. Fails if not available. |
| `GetEntity` | The `entity` of this NPC. Fails if not available. |
| `FindCreativeObjectsWithTag` | Goes through devices and props with the tag. |

## Related
- [learn: NPC behavior](https://learn.gorosuke.net/en/npc/basic/behavior/)
- [tag](../../Verse/tag/README.md)
