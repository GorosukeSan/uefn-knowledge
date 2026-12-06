# npc_behavior

> Summary: Inherit from this to create a custom NPC behavior. The npc_behavior can be defined for a character in a CharacterDefinition asset, or in a npc_spawner_device.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/AI`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Inherit from this to create a custom NPC behavior.
# The npc_behavior can be defined for a character in a CharacterDefinition asset, or in a npc_spawner_device.
npc_behavior<native><public> := class<abstract>:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [OnBegin](OnBegin.md) | This function is called when the NPC is added to the simulation. |
| [OnEnd](OnEnd.md) | This function is called when the NPC is removed from the simulation. |
| [GetAgent](GetAgent.md) | Returns the agent associated with this behavior. |
| [GetEntity](GetEntity.md) | Returns the entity associated with this behavior. |
| [FindCreativeObjectsWithTag](FindCreativeObjectsWithTag.md) (extension) | Generates a `creative_object_interface` for every creative object that has any tag of type `tag_type`. Will not find any |
