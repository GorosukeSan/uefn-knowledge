# tag

> Summary: The base class for marks you put on entities, devices and players. Define a mark with `class(tag)`, then find everything that has it or check for a state.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation/Tags`

## When to use it
You can write "open everything marked as a door" without holding a reference to each one. A door added later joins in as soon as it gets the mark.

Tags also describe the current state of a player, such as "invincible" or "team leader". Unlike a string name, a misspelled tag is a compile error, so it cannot go unnoticed.

## How to use it
This component defines a mark for gimmicks in general and one for doors as a kind of gimmick, then searches a room.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }

gimmick_tag<public> := class(tag){}
door_tag<public> := class(gimmick_tag){}

# Put this on door entities. It marks its own entity
room_door_component<public> := class<final_super>(component):

    OnBeginSimulation<override>():void =
        (super:)OnBeginSimulation()
        Entity.AddTag(door_tag{})

    Open<public>():void =
        Print("A door opened")

# Put this on the parent of the room. It opens every door inside
room_opener_component<public> := class<final_super>(component):

    OnSimulate<override>()<suspends>:void =
        Sleep(5.0)
        for:
            Marked : Entity.FindDescendantEntitiesWithTag(door_tag)
            Door := Marked.GetComponent[room_door_component]
        do:
            Door.Open()
```

Define tags at module level. They need no fields. The functions that add and remove them are described in [has_tags](../has_tags/README.md).

## Parent and child tags
Tag classes can inherit from each other. Searching for the parent also finds things marked with the child. Searching for the child does not find things that have only the parent.

| Mark on the object | Search with `gimmick_tag` | Search with `door_tag` |
| --- | --- | --- |
| `door_tag` | Found | Found |
| `gimmick_tag` | Found | Not found |

This lets you pick the range: reset a whole room with the parent, and handle only the doors with the child.

## Behavior and notes
- Pass a value (`door_tag{}`) when adding, and a type (`door_tag`) when searching or checking. Mixing them up is a type error.
- Do not rely on the order of the results. If order matters, sort by a position or a number.
- A tag can have fields, but `ContainsTag[]` only tells whether it is there. Data you want to read back is easier to handle as a field of a component.

## Declaration
```verse
# A base type used for tagging objects in order to hierarchically evaluate an objects classification.
tag<native><public> := class<abstract><castable>:
```

## Related
- [has_tags (add, remove, check)](../has_tags/README.md)
- [Finding targets with tags and interfaces](../../../uefn/02_SceneGraphDesign/TagAndInterfaceDiscovery.md)
- [learn: tags](https://learn.gorosuke.net/en/component-docs/basic/tag/)
