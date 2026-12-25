# 02 Scene Graph design — index

How to structure entities and components, event flow, lifecycle, runtime construction and settings. For an overview, start with [Architecture comparison of Scene Graph projects and shared design principles](ArchitectureComparison.md).

## Overview
- [Architecture comparison of Scene Graph projects and shared design principles](ArchitectureComparison.md)

## Structure and conventions
- [Abstract base component + Kit (derived) pattern](AbstractBaseAndKitPattern.md)
- [System / Kit folder and module convention](SystemKitFolderConvention.md)
- [Attaching several components of the same base to one entity](OneComponentPerBasePerEntity.md) (they attach at runtime, not in the editor; design one entity per Action)
- [Separating logic from visuals](LogicVisualSeparation.md) (state-change event → visual component)
- [Using child entities as configuration data](ChildEntitiesAsData.md) (instead of array @editable)
- [One place for entry points, decisions and settings](SingleSourceOfTruth.md) (duplication problems)
- [Retiring, removing and identifying unused components](ComponentRetirementAndRemoval.md) (keep the class, removal order, inventory)

## Notifications and events
- [Routing scene_event](SceneEventRouting.md) (when to use SendUp / SendDown / direct calls)
- [Consuming a scene_event](SceneEventConsumption.md) (the return value of OnReceive)
- [Plugin-style extension with a root component plus descendant Actions / public events](EventHubAndActionPlugins.md)
- [Loosely coupled discovery with tags and interface casts](TagAndInterfaceDiscovery.md)
- [Event ordering and the "if accepted, it must complete" contract](EventOrderingAndCompletionContract.md) (signals, waits, confirmation)

## Lifecycle and subscriptions
- [Component lifecycle](ComponentLifecycle.md) (OnBeginSimulation / OnSimulate / OnReceive / OnEndSimulation)
- [The order in which component and inventory callbacks run](CallOrder.md)
- [Managing subscriptions and cancelables](SubscriptionAndCancelables.md) (split by lifetime)
- [Lifecycle layers and a single termination path that is always taken](LifecycleLayersAndSingleTermination.md)
- [What you may fetch at initialization, references that go stale on rebuild, and periodic watchdogs](InitializationAndSelfHealing.md)
- [Create one "owner" for shared devices and shared settings](SharedResourceRefCountOwner.md) (per-player reference counts)
- [Defensive patterns for asynchronous work](ConcurrencyGuards.md) (generation numbers, idempotent entry points, funnels, race / defer)

## Game flow
- [The Step pattern for game loops](GameLoopStepPattern.md) (building phases from direct child entities)
- [Real-time schedule design](RealTimeClockAndSchedule.md) (one clock, pure evaluation, write only on change)
- [A state machine built from an entity tree](GameSequenceNodeTree.md) (sequence → node → transition → condition) and start signals

## Managers, players and runtime construction
- [Finding a Manager / Registry and declaring dependencies](ManagerAndRegistryLookup.md)
- [Patterns for creating per-player entities / objects](PerPlayerEntityPattern.md)
- [Using the ready-made entities](StandardEntities.md)
- [Attaching things to a player](PlayerEntity.md)
- [Player state tags](PlayerStateTags.md) (string state IDs plus reference counts)
- [Runtime entity construction, prefabs, following, and cleanup](RuntimeEntityConstruction.md)
- [Designing area detection](VolumeZoneDesign.md) (Volume / zone)

## Settings
- [@editable design](EditableDesign.md) (types, keys, device references, MCP editability)
- [Data-driven settings](DataDrivenSettings.md) (settings entity / JSON string / milestone table)

## API constraints and specific areas
- [Constraints and workarounds of standard Scene Graph components / APIs](SceneGraphApiConstraints.md) (those that affect design)
- [Scene Graph item design patterns](SceneGraphItemPatterns.md) (holder, equipped-only logic, consumption, drop)
- [Building abilities: separate activation, effect and cancellation](AbilityEffects.md)
- [interactable_component fixes and cautions](InteractableComponentFixes.md) (v44.00)
- [Perception API](PerceptionApi.md) (Scene Graph sight, hearing and touch; experimental in v44.00)
- [Eyes, ears, legs and brain for an NPC without npc_behavior](CustomNpcPerception.md)
- [Coordinate mapping and converting a BP Actor to entities](CoordinatesAndBpConversion.md)
- [Scene Graph Input](SceneGraphInputSubscription.md) (entities receive input as scene_events; experimental in v44.00)
- [Scene Graph Navigation pathfinding](NavigationFindPath.md) (FindPath; experimental in v44.00)
- [Making an invisible wall](MeshCollision.md) (Queryable decides whether people are blocked)
- [Casting a ray](Raycast.md) — Casting a line to find what a player looks at or where a shot lands (which settings work, and how to filter hits)
- [Finding out who was hit through a handle](MeshPartHandle.md)
- [Attach a Niagara effect to hands or head with Verse only](AbilityParticles.md)
