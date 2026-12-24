# 02 Scene Graph design — index

How to structure entities and components, event flow, lifecycle, runtime construction and settings. For an overview, start with [ArchitectureComparison](ArchitectureComparison.md).

## Overview
- [ArchitectureComparison](ArchitectureComparison.md) — Architecture comparison of Scene Graph projects and shared design principles

## Structure and conventions
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md) — Abstract base component + Kit (derived) pattern
- [SystemKitFolderConvention](SystemKitFolderConvention.md) — System / Kit folder and module convention
- [OneComponentPerBasePerEntity](OneComponentPerBasePerEntity.md) — Attaching several components of the same base to one entity (they attach at runtime, not in the editor; design one entity per Action)
- [LogicVisualSeparation](LogicVisualSeparation.md) — Separating logic from visuals (state-change event → visual component)
- [ChildEntitiesAsData](ChildEntitiesAsData.md) — Using child entities as configuration data (instead of array @editable)
- [SingleSourceOfTruth](SingleSourceOfTruth.md) — One place for entry points, decisions and settings (duplication problems)
- [ComponentRetirementAndRemoval](ComponentRetirementAndRemoval.md) — Retiring, removing and identifying unused components (keep the class, removal order, inventory)

## Notifications and events
- [SceneEventRouting](SceneEventRouting.md) — Routing scene_event (when to use SendUp / SendDown / direct calls)
- [SceneEventConsumption](SceneEventConsumption.md) — Consuming a scene_event (the return value of OnReceive)
- [EventHubAndActionPlugins](EventHubAndActionPlugins.md) — Plugin-style extension with a root component plus descendant Actions / public events
- [TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md) — Loosely coupled discovery with tags and interface casts
- [EventOrderingAndCompletionContract](EventOrderingAndCompletionContract.md) — Event ordering and the "if accepted, it must complete" contract (signals, waits, confirmation)

## Lifecycle and subscriptions
- [ComponentLifecycle](ComponentLifecycle.md) — Component lifecycle (OnBeginSimulation / OnSimulate / OnReceive / OnEndSimulation)
- [CallOrder](CallOrder.md) — The order in which component and inventory callbacks run
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md) — Managing subscriptions and cancelables (split by lifetime)
- [LifecycleLayersAndSingleTermination](LifecycleLayersAndSingleTermination.md) — Lifecycle layers and a single termination path that is always taken
- [InitializationAndSelfHealing](InitializationAndSelfHealing.md) — What you may fetch at initialization, references that go stale on rebuild, and periodic watchdogs
- [SharedResourceRefCountOwner](SharedResourceRefCountOwner.md) — Create one "owner" for shared devices and shared settings (per-player reference counts)
- [ConcurrencyGuards](ConcurrencyGuards.md) — Defensive patterns for asynchronous work (generation numbers, idempotent entry points, funnels, race / defer)

## Game flow
- [GameLoopStepPattern](GameLoopStepPattern.md) — The Step pattern for game loops (building phases from direct child entities)
- [RealTimeClockAndSchedule](RealTimeClockAndSchedule.md) — Real-time schedule design (one clock, pure evaluation, write only on change)
- [GameSequenceNodeTree](GameSequenceNodeTree.md) — A state machine built from an entity tree (sequence → node → transition → condition) and start signals

## Managers, players and runtime construction
- [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md) — Finding a Manager / Registry and declaring dependencies
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md) — Patterns for creating per-player entities / objects
- [StandardEntities](StandardEntities.md) — Using the ready-made entities
- [PlayerEntity](PlayerEntity.md) — Attaching things to a player
- [PlayerStateTags](PlayerStateTags.md) — Player state tags (string state IDs plus reference counts)
- [RuntimeEntityConstruction](RuntimeEntityConstruction.md) — Runtime entity construction, prefabs, following, and cleanup
- [VolumeZoneDesign](VolumeZoneDesign.md) — Designing area detection (Volume / zone)

## Settings
- [EditableDesign](EditableDesign.md) — @editable design (types, keys, device references, MCP editability)
- [DataDrivenSettings](DataDrivenSettings.md) — Data-driven settings (settings entity / JSON string / milestone table)

## API constraints and specific areas
- [SceneGraphApiConstraints](SceneGraphApiConstraints.md) — Constraints and workarounds of standard Scene Graph components / APIs (those that affect design)
- [SceneGraphItemPatterns](SceneGraphItemPatterns.md) — Scene Graph item design patterns (holder, equipped-only logic, consumption, drop)
- [AbilityEffects](AbilityEffects.md) — Building abilities: separate activation, effect and cancellation
- [InteractableComponentFixes](InteractableComponentFixes.md) — interactable_component fixes and cautions (v44.00)
- [PerceptionApi](PerceptionApi.md) — Perception API (Scene Graph sight, hearing and touch; experimental in v44.00)
- [CustomNpcPerception](CustomNpcPerception.md) — Eyes, ears, legs and brain for an NPC without npc_behavior
- [CoordinatesAndBpConversion](CoordinatesAndBpConversion.md) — Coordinate mapping and converting a BP Actor to entities
- [SceneGraphInputSubscription](SceneGraphInputSubscription.md) — Scene Graph Input (entities receive input as scene_events; experimental in v44.00)
- [NavigationFindPath](NavigationFindPath.md) — Scene Graph Navigation pathfinding (FindPath; experimental in v44.00)
- [MeshCollision](MeshCollision.md) — Making an invisible wall (Queryable decides whether people are blocked)
- [Raycast](Raycast.md) — Casting a line to find what a player looks at or where a shot lands (which settings work, and how to filter hits)
- [MeshPartHandle](MeshPartHandle.md) — Finding out who was hit through a handle
- [AbilityParticles](AbilityParticles.md) — Attach a Niagara effect to hands or head with Verse only
