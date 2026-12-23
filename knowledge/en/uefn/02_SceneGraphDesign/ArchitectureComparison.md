# Architecture comparison of Scene Graph projects and shared design principles

> Summary: Organizes the structures of several Scene Graph-centered UEFN projects into four approaches (approaches A to D), compares them, and lists the design principles shared by all of them and the points where choices diverged. Read this first when deciding the skeleton of a new project.
> Applies to: UEFN v43.00 | Confidence: Unverified (the comparison of approaches is an organization from reading the structure of real projects; only the implementation comparison at the end states its own confidence)

## Problem / Background
Approaches A to D are used in projects of different genres and sizes, but all are written on the policy of "keep creative_device to a minimum and build with entity / component / scene_event". The shared parts can be treated as a de facto standard design, and the parts that diverged as trade-offs.

## Overview of each approach
| | Approach A | Approach B | Approach C | Approach D |
|---|---|---|---|---|
| Skeleton | Each feature inherits a shared base module (subscription, cancelable, lookup, Volume) | Two layers: a shared layer + a project-specific layer; System / Kit | A group of Manager components + a common lifecycle interface | Independent System groups, abstract base + Kit |
| Player management | A management component under the root does a global SendDown of join / leave / respawn / defeat; state is a set of string state IDs | Management component, then a slot entity per player, then attachment, then view entity | A management component holds `[player]` controller objects (state enum, UI, subscriptions, attachments, Disposed event) | A zone base identifies players on enter / exit; the game loop holds one challenger at a time |
| Progress control | Three layers: one play > sequence > round; transitions in the root class; one terminal event | A state machine as an entity tree (sequence, node, transition, condition) + start / stop signals | Each Manager starts processing at round start; time-limited processing uses race + defer | A Step approach that runs direct child entities in Order; race + defer |
| Notification | scene_event (global from SimulationEntity) + public event alongside, with a no-consume rule | scene_event to own entity / global / player slot; visual components receive changes | Subscribe to a Manager's public `event(tuple(player, id))` (plugin style) | scene_event SendUp / SendDown, Component.SendDown to the same entity |
| Reference and discovery | Generic functions for ancestor search and world search; devices by tag + naming prefix | World search (service locator); child entities as settings data | `@editable Manager:entity` + GetComponent, caching, tag + interface cast | Tag search (entity / device), interface cast |
| Settings | Three channels: @editable / settings entity / JSON string; `<castable>` keys | Nested settings classes, a Kit for tooltips, `@editable_number` range required | Polymorphic @editable array, prefab option | Avoid arrays; scalars and child entities + Order (emphasizing MCP editability) |

## Solution (design principles shared by all approaches)

### 1. A feature is a component; differences are swapping derived components
All approaches take the shape "an abstract base component holds the flow and derived classes fill the holes". Express differences in mode or kind not with an enum but by which derived component is attached and by the shape of the entity tree. See [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md).

### 2. The sender does not know the receiver
Notify with scene_event SendUp / SendDown or a public event, and do not modify the sender when a receiver is added. Assuming that siblings are not reached, send global notifications from SimulationEntity. Do not consume global broadcasts. See [SceneEventRouting](SceneEventRouting.md) / [SceneEventConsumption](SceneEventConsumption.md).

### 3. One feature = one module, dependencies in one direction
A folder / module per feature, control of the public range with access specifiers, and one-way dependency from the shared base to higher-level features. See [SystemKitFolderConvention](SystemKitFolderConvention.md).

### 4. Explicit lifetime and centralized cleanup
Hold subscription cancelables by lifetime and always clean up in one of `OnEndSimulation` / defer / a terminal event. Gather interruption paths with race, and put cleanup in defer or in "one terminal that is always passed through". See [SubscriptionAndCancelables](SubscriptionAndCancelables.md) / [ComponentLifecycle](ComponentLifecycle.md) / [LifecycleLayersAndSingleTermination](LifecycleLayersAndSingleTermination.md).

### 5. Gather per-player state in one place
The forms differ (a set of state IDs, slot entities, controller objects), but all hold "per-player state and cleanup on leave in one place". For a player who joins midway, process existing players first and then subscribe. See [PerPlayerEntityPattern](PerPlayerEntityPattern.md) / [PlayerStateTags](PlayerStateTags.md).

### 6. A design that can be rearranged by placement (editor / MCP)
Child entities as settings data, child entities with Order, actions that increase just by adding children, and joining a target just by attaching a tag. Widen the range in which features can be assembled by level composition without rewriting Verse. See [ChildEntitiesAsData](ChildEntitiesAsData.md) / [EventHubAndActionPlugins](EventHubAndActionPlugins.md) / [TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md).

### 7. For things you cannot hold a reference to, use tags and interfaces
Handle NPC behavior, devices and cross-cutting bulk operations loosely coupled with tag search and interface casts.

### 8. State the "one in the world" assumption
Look up player management, registries, grids and the like on the assumption that one is placed in the world. Write "one per world is required" in the class header comment or design document. See [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md).

## Points where choices diverged (trade-offs)
| Point | Options | Rule of thumb |
|---|---|---|
| Reference to a Manager | Lookup function (A, B, D) / `@editable` entity reference (C) | Lookup function if placed via MCP or AI. @editable if a human wants to link explicitly (combine with missing-setting detection) |
| Waiting for a dependency to initialize | Fixed `Sleep(0.1)` (much of C) / one-frame `Sleep(0.0)` (B, D) / Await a ready event | Await an event for new work. Sleep is a stopgap |
| Player state | Set of string IDs (A) / state enum (C) / view under a slot entity (B) | ID set + reference counting if you hold several states at once or write conditions declaratively. Enum if simple |
| Progress control | Three-layer hooks (A) / node tree (B) / Step approach (D) | Step for single-line stages, node tree if there are branches or mode selection, three layers for round repetition combined with multiple actions |
| Polymorphic settings | `@editable` polymorphic array (C) / child entities (B, D) / one Action per entity (A) | Child entities if MCP editing is needed. A polymorphic array is fine if editor-only |
| Order of children | Placement order (B) / `Order` field (D) | Use `Order`, and do not rely on the return order of Find-style calls or GetEntities |
| Dependence on `OnEndSimulation` | Treated as a fallback (A) / the main cleanup (D) | Do not rely on just one; clean up idempotently in both (see [ComponentLifecycle](ComponentLifecycle.md)) |

## Estimated ease of adding and removing (the same subject implemented once in each of four designs; Partially verified (v43.00 build and editor). Runtime not checked)
The subject is "round-based play, per-player score, coins that vanish when taken, a zone that awards points while you are inside, and a HUD". Each design was written once, so the line and step counts below are rough; read only the trend. The four designs are Unity-style (Manager + @editable references + a registration array), ECS-style (data components + a group of systems at the root), the System / Kit approach (System folders + base and Kit + node-tree progress + slot; the same build as approach B above), and custom (a ledger at the game root + ancestor search + a ready event, feature = folder).
| Aspect | Unity-style | ECS-style | System / Kit approach | Custom |
|---|---|---|---|---|
| MCP writes for first placement | 21 | 23 | 42 (node tree) | 20 |
| Diff to add a new item | +35 lines / 1 file | +36 / 1 | **+13 / 2** (one Kit) | +33 / 2 |
| Placing the new item | 5 times (reference + registration array) | 5 times (also add a system) | 3 times (just place it) | 4 times (just place it) |
| Removing a feature | Cut out the middle of 1 file | Cut 3 places in 1 file (a wrong range deletes a neighboring feature) | Just delete the folder | Just delete the folder |
| Removing one placed object | `null` remains in the registration array | No problem | No problem | No problem |
| Wrong placement | A missing reference shows in the log | A forgotten system is silent | Placing it outside a node silently does not work | Placing it outside the root logs |
- For adding, "flow in the base, differences in a Kit" gives the smallest diff. For removing, "feature = folder (module)" is safest.
- Approaches that give meaning to parent-child relations (node tree, game root) need less placement effort, but need a mechanism to detect misplacement (an automatic placement check, or logging that "there is no parent").
- MCP could not write tags on `tag_component` (in v43.x; see item 11 of [EditableDesign](EditableDesign.md); Partially verified), so if you build through MCP, find things by component type and ancestor search rather than tag search.
- Finding the "one in the world" by searching the whole world mixes things up when the same subject is placed in two areas. Finding it by ancestor search from the game root keeps each area independent.

## Anti-patterns (common pitfalls)
- SendDown from directly under the root, which does not reach siblings.
- Consuming a global broadcast event, so receivers become order-dependent.
- Discarding the cancelable, which leads to double subscription.
- Placing cleanup where an interruption path skips it.
- Attaching two components of the same base to one entity.

## Related
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
- [SceneEventRouting](SceneEventRouting.md)
- [SceneEventConsumption](SceneEventConsumption.md)
- [SystemKitFolderConvention](SystemKitFolderConvention.md)
- [SubscriptionAndCancelables](SubscriptionAndCancelables.md)
- [ComponentLifecycle](ComponentLifecycle.md)
- [LifecycleLayersAndSingleTermination](LifecycleLayersAndSingleTermination.md)
- [PerPlayerEntityPattern](PerPlayerEntityPattern.md)
- [PlayerStateTags](PlayerStateTags.md)
- [ChildEntitiesAsData](ChildEntitiesAsData.md)
- [EventHubAndActionPlugins](EventHubAndActionPlugins.md)
- [TagAndInterfaceDiscovery](TagAndInterfaceDiscovery.md)
- [ManagerAndRegistryLookup](ManagerAndRegistryLookup.md)
