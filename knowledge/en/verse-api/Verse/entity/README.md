# entity

> Summary: Entities are the base object in the SceneGraph. * Objects in experiences are constructed of one or more entities. * Entities are hierarchical. You can query your parent using `GetParent` and add child entities using `AddEntities`. * Behavior is added to entities through `component`s. You can add new components using `AddComponents`. * The structure and content of entities is dynamic and be changed at any time through your experience . ============================================================================== Deriving from entity  In the SceneGraph system a class that derives from `entity` is also known as a prefab. Prefabs are useful when you want to spawn/re-use a collection of entities and components many times within your game. Primarily prefabs are authored through the editor, with their Verse classes generated as part of the build into the projects Assets.digest.verse file.  While you can create base prefabs for common game object types like a vehicle or character, we highly recommended that you do not add code directly to the entity class, and instead keep logic in components. Keeping logic and data in components allows you to restructure your prefabs throughout production of your experience, without needing to massively refactor your class structure.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/SceneGraph`

## Declaration
```verse
# Entities are the base object in the SceneGraph.
# * Objects in experiences are constructed of one or more entities.
# * Entities are hierarchical. You can query your parent using `GetParent` and add child entities using `AddEntities`.
# * Behavior is added to entities through `component`s. You can add new components using `AddComponents`.
# * The structure and content of entities is dynamic and be changed at any time through your experience
# .
# ==============================================================================
# Deriving from entity
# 
# In the SceneGraph system a class that derives from `entity` is also known as a prefab. Prefabs are useful when you
# want to spawn/re-use a collection of entities and components many times within your game. Primarily prefabs are
# authored through the editor, with their Verse classes generated as part of the build into the projects
# Assets.digest.verse file.
# 
# While you can create base prefabs for common game object types like a vehicle or character, we highly recommended
# that you do not add code directly to the entity class, and instead keep logic in components. Keeping logic and data in
# components allows you to restructure your prefabs throughout production of your experience, without needing to massively
# refactor your class structure.
entity<native><public> := class<concrete><unique><transacts><castable>(has_tags, @available {MinUploadedAtFNVersion := 4400} origin):
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [GetParent](GetParent.md) | Returns the parent entity of this entity. * The parent entity controls the lifetime of its child entities and components |
| [RemoveFromParent](RemoveFromParent.md) | Removes this entity from its parent. This is used to remove entities from the scene. * Components on this entity and its |
| [AddEntities](AddEntities.md) | Adds the provided entities as children of this entity. * If child entity already has a parent, removes the entity from i |
| [GetEntities](GetEntities.md) | Returns the child entities belonging to this entity which are accessible from the calling context. * This method only ge |
| [GetComponent](GetComponent.md) | Succeeds and returns the child component of type `component_type` if it exists and is accessible from the calling contex |
| [GetComponents](GetComponents.md) | Returns the child components belonging to this entity which are accessible from the calling context. |
| [AddComponents](AddComponents.md) | Adds the provided components to the entity. * A component should only be added to the entity it was constructed with. Ad |
| [GetTransform](GetTransform.md) | Returns the global transform of this entity so that it can be used directly as the origin of another entity. See `transf |
| [SendUp](SendUp.md) | Send a scene event to this entity and then up the hierarchy. First, SendDown/OnReceive will be invoked on each component |
| [SendDown](SendDown.md) | Send a scene event to this entity and then down the hierarchy. First, SendDown/OnReceive will be invoked on each compone |
| [AddTag](AddTag.md) | Adds a `tag` instance to this entity. Returns a `tag_key` that is uniquely associated with the added instance. |
| [RemoveTag](RemoveTag.md) | Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise. |
| [RemoveAllTags](RemoveAllTags.md) | Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise. |
| [RemoveAllTagsExcept](RemoveAllTagsExcept.md) | Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwis |
| [ContainsTag](ContainsTag.md) | Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise. |
| [ContainsAllTags](ContainsAllTags.md) | Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means th |
| [ContainsAnyTag](ContainsAnyTag.md) | Succeeds if at least of the types in `tag_types` is found in this container, fails otherwise. Note that this means that |
| [IsInScene](IsInScene.md) (extension) | Succeeds if the entity is currently in the scene. * Succeeds once the entity is added under the simulation entity or und |
| [FindDescendantEntitiesWithTag](FindDescendantEntitiesWithTag.md) (extension) | Finds all descendant entities including `InEntity` that has any tags of type `tag_type`. When querying from the simulati |
| [FindAncestorEntitiesWithTag](FindAncestorEntitiesWithTag.md) (extension) | Finds all ancestor entities to `InEntity` that has any tags of type `tag_type`. The order of the returned entities is un |
| [GetSimulationEntity](GetSimulationEntity.md) (extension) | Returns the simulation entity parent for this entity. * The simulation entity is the rootmost entity in an experience. * |
| [GetGlobalTransform](GetGlobalTransform.md) (extension) | Returns the global transform of this entity, in the case the entity does not have a transform_component it will return t |
| [GetLocalTransform](GetLocalTransform.md) (extension) | Returns the local transform of this entity, in the case the entity does not have a transform_component it will return id |
| [GetOrigin](GetOrigin.md) (extension) | Returns the origin of the entity in any, in the case the entity does not have a transform_component the method will fail |
| [SetGlobalTransform](SetGlobalTransform.md) (extension) | Sets the global transform of this entity, in the case the entity does not have a transform_component it will create one |
| [SetLocalTransform](SetLocalTransform.md) (extension) | Sets the local transform of this entity, in the case the entity does not have a transform_component it will create one a |
| [SetOrigin](SetOrigin.md) (extension) | Sets the origin of this entity, in the case the entity does not have a transform_component it will create one and set it |
| [ResetOrigin](ResetOrigin.md) (extension) | Resets the origin of this entity, which will now default to its parent |
| [FindDescendantEntities](FindDescendantEntities.md) (extension) | Finds all descendant entities including `InEntity` of type `entity_type`. The order of the returned entities is unspecif |
| [FindDescendantEntitiesWithComponent](FindDescendantEntitiesWithComponent.md) (extension) | Finds all descendant entities including `InEntity` containing a component of type `component_type`. The order of the ret |
| [FindDescendantComponents](FindDescendantComponents.md) (extension) | Finds all components attached to descendant entities to and including `InEntity` of type `component_type`. The order of |
| [FindAncestorEntities](FindAncestorEntities.md) (extension) | Finds all ancestor entities to `InEntity` of type `entity_type`. The order of the returned entities is unspecified and s |
| [FindAncestorEntitiesWithComponent](FindAncestorEntitiesWithComponent.md) (extension) | Finds all ancestor entities to `InEntity` containing a component of type `component_type`. The order of the returned ent |
| [FindAncestorComponents](FindAncestorComponents.md) (extension) | Finds all components attached to ancestor entities to `InEntity` of type `component_type`. The order of the returned com |
| [PlaySkeletalAnimation](PlaySkeletalAnimation.md) (extension) | Play a skeletal_animation on an entity |
| [FindOverlapHits](FindOverlapHits.md) (extension) | Find all objects in the scene that currently overlap this entity. |
| [FindSweepHits](FindSweepHits.md) (extension) | Find objects in the scene that would intersect this entity if it were swept from its location along the Displacement vec |
| [SetPresentableToPlayers](SetPresentableToPlayers.md) (extension) | Assign the players that this entity will be presented to. False = presentable to everyone, array = presentable to no one |
| [GetPresentableToPlayers](GetPresentableToPlayers.md) (extension) | Get the players that this entity is currently be presented to. False = presentable to everyone, array = presentable to n |
| [FindPath](FindPath.md) (extension) | Finds a path for `Instigator` from `StartPosition` to `DestinationPosition`, both world positions in centimeters. Return |
| [GetVoiceChannels](GetVoiceChannels.md) (extension) | Returns the `voice_channel`s registered on the simulation this `entity` belongs to |
| [GetTextChannels](GetTextChannels.md) (extension) | Returns the `text_channel`s registered on the simulation this `entity` belongs to |
| [AddChatChannel](AddChatChannel.md) (extension) | Registers a `chat_channel` to the simulation this `entity` belongs to. Fails if the channel's `agent_group` already has |
| [RemoveChatChannel](RemoveChatChannel.md) (extension) | Deregisters a `chat_channel` from the simulation this `entity` belongs to. |

## Declaration (excerpt)
```verse
# /Verse.org/SceneGraph
entity<native><public> := class<concrete><unique><transacts><castable>(has_tags):
```
- Because it is `<unique>`, it can be compared with `=` (used to check the identity of an entity taken from a hit).

## Functions
| Function | Content |
|---|---|
| [FindOverlapHits](FindOverlapHits.md) | Lists the overlapping targets (3 forms) |
| [FindSweepHits](FindSweepHits.md) | Lists what would be hit if moved (3 forms) |

## Related
- `MeshPartHandle`
