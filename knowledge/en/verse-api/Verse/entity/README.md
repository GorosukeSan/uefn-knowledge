# entity

> Summary: The base object of a scene. An `entity` is only a container: you give it looks and behavior by adding `component`s, and build larger things by parenting entities to each other.
> Applies to: UEFN v44.10 | Module: `/Verse.org/SceneGraph`

## When to use it
In Scene Graph, a light, a door, a coin and a zone are all entities. Code touches them in four situations: **finding** other things, **building and removing** at runtime, **moving**, and **sending events**. Deciding which one you are in tells you which functions to use.

A class derived from `entity` is called a prefab and is normally authored in the editor. The digest recommends keeping logic and data in components rather than in the derived class, so that you can restructure a prefab later without a large refactor.

To attach something to a person, target the character's entity, not the `player` ([Attaching things to a player](../../../uefn/02_SceneGraphDesign/PlayerEntity.md)).

## How to use it
This sample finds tagged spawn points, puts an object on each empty one, and removes the object after a while.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }

# Marks a place where an object may appear
spawn_point_tag<public> := class(tag){}

# Goes on each spawned object. Removes its own entity after a while
short_lived_component<public> := class<final_super>(component):
    LifeSeconds<public>:float = 10.0

    OnSimulate<override>()<suspends>:void =
        Sleep(LifeSeconds)
        Entity.RemoveFromParent()

# Goes on the parent entity that groups the spawn points
spawner_component<public> := class<final_super>(component):
    @editable
    IntervalSeconds:float = 15.0

    @editable
    HeightCentimeters:float = 50.0

    OnSimulate<override>()<suspends>:void =
        loop:
            FillEmptyPoints()
            Sleep(IntervalSeconds)

    FillEmptyPoints():void =
        # Pick only the points that have no children
        EmptyPoints := for (Point : Entity.FindDescendantEntitiesWithTag(spawn_point_tag), Point.GetEntities().Length = 0):
            Point
        for (Point : EmptyPoints):
            SpawnAt(Point)

    SpawnAt(Point:entity):void =
        Spawned := entity{}
        Spawned.AddComponents(array{short_lived_component{Entity := Spawned}})
        # It enters the scene here and its components start
        Point.AddEntities(array{Spawned})
        Offset := transform{Translation := vector3{Up := HeightCentimeters}}
        Spawned.SetLocalTransform(Offset)
```

The points found by `FindDescendantEntitiesWithTag` are first collected into an array, so that the hierarchy changes only after the search has finished. To make the object visible, add a mesh component to the array passed to `AddComponents`.

### Finding
Use `GetComponent[type]` for something on the same entity, `GetParent[]` for one level up, and `GetEntities()` for the direct children. To search several levels, use the functions that start with `Find`.

Each `Find` function combines a direction with a criterion. `FindDescendant…` goes down and `FindAncestor…` goes up; both can filter by entity type, component type or tag. **A downward search includes the starting entity, an upward search does not.** If you only want children, add `Found <> Entity` to the condition.

The order is unspecified. Do not assume the first result is the closest; if distance matters, walk up one level at a time with `GetParent[]`.

### Building and removing
Create with `entity{}`, add contents with [AddComponents](AddComponents.md), and start it by making it a child of an entity in the scene with [AddEntities](AddEntities.md). Remove it with [RemoveFromParent](RemoveFromParent.md). To attach to the root of the scene, get it with `GetSimulationEntity[]`.

If you keep a reference to an entity, `IsInScene[]` tells you whether it is still in the scene. It also fails when an ancestor was removed, which makes it more reliable than checking whether `GetParent[]` succeeds.

### Moving
Use [SetGlobalTransform](SetGlobalTransform.md) when you know the destination in world coordinates, and `SetLocalTransform` when you think in offsets from the parent. When the parent moves, the child follows and its local value stays the same. To make an entity follow something without parenting it, use [SetOrigin](SetOrigin.md).

### Sending events
[SendDown](SendDown.md) sends a `scene_event` down the hierarchy and `SendUp` sends it up; components receive it in `OnReceive`. Both start with the components on the entity itself, and once someone returns `true` the event does not reach any further entity.

Use `SendDown` to tell everything below that something has started, and `SendUp` for a part that reports "I was pressed" to the manager above it. The return value of both tells you whether anyone took it.

### Marking
Add a mark with `AddTag` and test it with `ContainsTag[type]`. A derived tag is also found through its base type, so one mechanism can answer both "all traps" and "only the spikes".

The `tag_key` returned by `AddTag` removes exactly that one instance through `RemoveTag`. Keep the key when you must not remove tags of the same type added by other systems. If removing the whole kind is fine, `RemoveAllTags` is enough.

## Behavior and notes
- `GetParent[]` fails on the root of the scene and on an entity that has not been added anywhere. A loop that walks up can end on that failure.
- An entity just created with `entity{}` has no components, and reading its position gives the origin. Writing a position adds a `transform_component` automatically (v44.00).
- The same tag type can be added many times. After adding it twice, `ContainsTag[]` still succeeds when one is removed. `RemoveTag[]` fails for a key that was already used or that belongs to another entity.
- With an empty array, `ContainsAllTags` succeeds and `ContainsAnyTag` fails. If the list comes from an `@editable` field, this decides what happens when it is left unset.
- `RemoveAllTags` and `RemoveAllTagsExcept` fail when there was nothing to remove. If you only need the tags to be gone, wrap the call in `if` and ignore the failure.
- Chat channels are registered on the simulation, not on each entity. `AddChatChannel` returns an error `result` when the group is over the limit (80 for voice, 100 for text) ([Creating text and voice chat channels from Verse](../../../uefn/04_Gameplay_Platform/ChatChannels.md)).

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
    # Returns the parent entity of this entity.
    #   * The parent entity controls the lifetime of its child entities and components. When an entity
    #     is removed from the scene, all its child entities and components will be removed as well.
    #   * Method fails if there is currently no parent entity.
    GetParent<native><final><public>()<decides><reads>:entity

    # Removes this entity from its parent. This is used to remove entities from the scene.
    #   * Components on this entity and its children will run through `OnEndSimulation` -> `OnRemovingFromScene`.
    #   * Entity can be added back later by using `NewParent.AddEntities`.
    RemoveFromParent<native><final><public>():void

    # Adds the provided entities as children of this entity.
    #   * If child entity already has a parent, removes the entity from its current parent and adds it to the new one.
    #   * Added child entities will move through their lifetime methods until they match the state of the new parent.
    AddEntities<native><final><public>(NewChildEntities:[]entity):void

    # Returns the child entities belonging to this entity which are accessible from the calling context.
    #   * This method only gets the direct entity children. To query multiple levels down the entity structure use
    #     the Find* query methods instead.
    GetEntities<native><final><public>()<reads>:[]entity

    # Succeeds and returns the child component of type `component_type` if it exists and is accessible from the calling context.
    #   Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the returned component has achieved the corresponding phase.
    #   Fails if no component of `component_type` exists or can be accessed.
    GetComponent<native><final><public>(component_type:castable_subtype(component))<decides><reads><predicts>:component_type

    # Returns the child components belonging to this entity which are accessible from the calling context.
    GetComponents<native><final><public>()<reads><predicts>:[]component

    # Adds the provided components to the entity.
    #   * A component should only be added to the entity it was constructed with. Adding it to a different entity is not supported and should not be relied upon.
    #   * If a component is not allowed to be added to this entity it is skipped.
    #   Note: When called during the AddedToScene or BeginSimulation phase, it will make sure the added component has achieved the corresponding phase.
    #   * Components are added following these rules:
    #       1. All components are added to the entity child list.
    #       2. All components have `OnAddedToScene` called (if this entity is in the scene).
    #       3. All components have `OnBeginSimulation` called (if this entity is simulating).
    AddComponents<native><final><public>(Components:[]component):void

    @available {MinUploadedAtFNVersion := 4400}
    # Returns the global transform of this entity so that it can be used directly as the origin of another entity. See `transform_component`.
    GetTransform<override>()<transacts>:(/Verse.org/SpatialMath:)transform = external {}

    # Send a scene event to this entity and then up the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendUp will be invoked on this entity's parent. Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
    SendUp<native><native_callable><final><public>(SceneEvent:scene_event):logic

    # Send a scene event to this entity and then down the hierarchy. First, SendDown/OnReceive will be invoked on each component on this entity. Next, SendDown will be invoked on each child entity.  Consuming the event at any point will halt propagation. Returns true if any participant consumed the event.
    SendDown<native><native_callable><final><public>(SceneEvent:scene_event):logic

    # Adds a `tag` instance to this entity. Returns a `tag_key` that is uniquely associated with the added instance.
    AddTag<override><native><final>(Tag:tag)<transacts>:tag_key

    # Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
    RemoveTag<override><native><final>(Key:tag_key)<transacts><decides>:void

    # Removes all tag instances of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTags<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

    # Removes all tag instances that are not of type `tag_type`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<override><native><final>(tag_type:castable_subtype(tag))<transacts><decides>:void

    # Removes all tag instances that are not of any of the types in `tag_types`, succeeds if at least one instance was removed, fails otherwise.
    RemoveAllTagsExcept<override><native><final>(tag_types:[]castable_subtype(tag))<transacts><decides>:void

    # Succeeds if at least one tag of type `tag_type` is found in this container, fails otherwise.
    ContainsTag<override><native><final>(tag_type:castable_subtype(tag))<decides><reads>:void

    # Fails if at least one type in `tag_types` cannot be found in this container, succeeds otherwise. Note that this means that if `tag_types` is empty this call succeeds.
    ContainsAllTags<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void

    # Succeeds if at least of the types in `tag_types` is found in this container, fails otherwise. Note that this means that if `tag_types` is empty this call fails.
    ContainsAnyTag<override><native><final>(tag_types:[]castable_subtype(tag))<decides><reads>:void
```

## Functions
| Function | Description |
| --- | --- |
| [GetComponent](GetComponent.md) | Returns the component of the given type or a derived type. Fails if there is none |
| `GetComponents` | Returns all components on the entity |
| `GetParent` | Returns the parent. Fails if there is none |
| `GetEntities` | Returns the direct children, without grandchildren. In v44.00 they were in the order they were added |
| `GetSimulationEntity` (extension) | Returns the root of the scene. Fails for an entity outside the scene |
| `FindDescendantEntities` (extension) | Searches the entity and its descendants for an entity type |
| `FindDescendantEntitiesWithComponent` (extension) | Searches the entity and its descendants for entities that have a component type |
| [FindDescendantEntitiesWithTag](FindDescendantEntitiesWithTag.md) (extension) | Searches the entity and its descendants for entities that have a tag type |
| [FindDescendantComponents](FindDescendantComponents.md) (extension) | Collects components of a type from the entity and its descendants |
| `FindAncestorEntities` (extension) | Searches the ancestors for an entity type. Searching for `entity` includes the root |
| `FindAncestorEntitiesWithComponent` (extension) | Searches the ancestors for entities that have a component type |
| `FindAncestorEntitiesWithTag` (extension) | Searches the ancestors for entities that have a tag type |
| `FindAncestorComponents` (extension) | Collects components of a type from the ancestors |
| [FindOverlapHits](FindOverlapHits.md) (extension) | Finds what overlaps a place |
| [FindSweepHits](FindSweepHits.md) (extension) | Finds what would be hit by a move, nearest first. Also used for [ray casts](../../../uefn/02_SceneGraphDesign/Raycast.md) |
| [FindPath](FindPath.md) (extension) | Finds a walkable path between two points (`@experimental`) |
| [AddComponents](AddComponents.md) | Adds components. They start at once if the entity is in the scene |
| [AddEntities](AddEntities.md) | Adds children, moving them from any previous parent |
| [RemoveFromParent](RemoveFromParent.md) | Detaches the entity and removes it from the scene |
| `IsInScene` (extension) | Succeeds while the entity is in the scene (since v44.00) |
| `GetGlobalTransform` (extension) | Returns the world position, rotation and scale |
| [SetGlobalTransform](SetGlobalTransform.md) (extension) | Sets the world position, rotation and scale |
| `GetLocalTransform` (extension) | Returns the transform relative to the parent, or to the origin if one is set |
| `SetLocalTransform` (extension) | Sets the transform relative to the parent, or to the origin if one is set |
| `GetTransform` | Same value as `GetGlobalTransform`. Lets an entity be used as an origin (since v44.00) |
| [SetOrigin](SetOrigin.md) (extension) | Uses something other than the parent as the base for the position |
| `GetOrigin` (extension) | Returns the origin set by `SetOrigin`. Fails if none is set |
| `ResetOrigin` (extension) | Returns to the parent as the base |
| [SendDown](SendDown.md) | Sends a `scene_event` to its own components and then down |
| `SendUp` | Sends a `scene_event` to its own components and then up |
| `AddTag` | Adds one tag and returns the `tag_key` that removes it |
| `RemoveTag` | Removes the one instance the key refers to. Fails if it is not there |
| `RemoveAllTags` | Removes every tag of a type, including derived types |
| `RemoveAllTagsExcept` | Removes every tag except the given type or array of types |
| `ContainsTag` | Succeeds if a tag of the type or a derived type is present |
| `ContainsAllTags` | Succeeds if every type in the array is present |
| `ContainsAnyTag` | Succeeds if any type in the array is present |
| [SetPresentableToPlayers](SetPresentableToPlayers.md) (extension) | Limits which players the entity is presented to |
| `GetPresentableToPlayers` (extension) | Reads that setting. `false` means everyone |
| `PlaySkeletalAnimation` (extension) | Plays a skeletal animation on the entity (`@experimental`; not usable in a published island) |
| `GetVoiceChannels` (extension) | Returns the voice channels registered on the simulation |
| `GetTextChannels` (extension) | Returns the text channels registered on the simulation |
| `AddChatChannel` (extension) | Registers a chat channel on the simulation |
| `RemoveChatChannel` (extension) | Removes a chat channel from the simulation |

## Related
- [component](../component/README.md)
- [Creating entities at runtime](../../../uefn/02_SceneGraphDesign/RuntimeEntityConstruction.md)
- [Finding targets by tag and interface](../../../uefn/02_SceneGraphDesign/TagAndInterfaceDiscovery.md)
- [How far a scene_event travels](../../../uefn/02_SceneGraphDesign/SceneEventRouting.md)
