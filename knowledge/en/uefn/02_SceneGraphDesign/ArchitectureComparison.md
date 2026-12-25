# Architecture comparison of Scene Graph projects and shared design principles

> Summary: Design principles for a Scene Graph-centered UEFN project, and how to choose at the points where designs diverge. Read this first when deciding the skeleton of a new project.
> Applies to: UEFN v43.00

## Problem / Background
This page covers design on the policy of "keep creative_device to a minimum and build with entity / component / scene_event": first the principles that hold for any structure, then how to choose where structures diverge.

## Solution (shared design principles)

### 1. A feature is a component; differences are swapping derived components
Use the shape "an abstract base component holds the flow and derived classes fill the holes". Express differences in mode or kind not with an enum but by which derived component is attached and by the shape of the entity tree. See [Abstract base component + Kit (derived) pattern](AbstractBaseAndKitPattern.md).

### 2. The sender does not know the receiver
Notify with scene_event SendUp / SendDown or a public event, and do not modify the sender when a receiver is added. Assuming that siblings are not reached, send global notifications from SimulationEntity. Do not consume global broadcasts. See [Routing scene_event](SceneEventRouting.md) / [Consuming a scene_event](SceneEventConsumption.md).

### 3. One feature = one module, dependencies in one direction
A folder / module per feature, control of the public range with access specifiers, and one-way dependency from the shared base to higher-level features. See [System / Kit folder and module convention](SystemKitFolderConvention.md).

### 4. Explicit lifetime and centralized cleanup
Hold subscription cancelables by lifetime and always clean up in one of `OnEndSimulation` / defer / a terminal event. Gather interruption paths with race, and put cleanup in defer or in "one terminal that is always passed through". See [Managing subscriptions and cancelables](SubscriptionAndCancelables.md) / [Component lifecycle](ComponentLifecycle.md) / [Lifecycle layers and a single termination path that is always taken](LifecycleLayersAndSingleTermination.md).

### 5. Gather per-player state in one place
Whichever form you use (a set of state IDs, slot entities, controller objects), hold "per-player state and cleanup on leave" in one place. For a player who joins midway, process existing players first and then subscribe. See [Patterns for creating per-player entities / objects](PerPlayerEntityPattern.md) / [Player state tags](PlayerStateTags.md).

### 6. A design that can be rearranged by placement (editor / MCP)
Child entities as settings data, child entities with Order, actions that increase just by adding children, and joining a target just by attaching a tag. Widen the range in which features can be assembled by level composition without rewriting Verse. See [Using child entities as configuration data](ChildEntitiesAsData.md) / [Plugin-style extension with a root component plus descendant Actions / public events](EventHubAndActionPlugins.md) / [Loosely coupled discovery with tags and interface casts](TagAndInterfaceDiscovery.md).

### 7. For things you cannot hold a reference to, use tags and interfaces
Handle NPC behavior, devices and cross-cutting bulk operations loosely coupled with tag search and interface casts.

### 8. State the "one in the world" assumption
Look up player management, registries, grids and the like on the assumption that one is placed in the world. Write "one per world is required" in the class header comment or design document. See [Finding a Manager / Registry and declaring dependencies](ManagerAndRegistryLookup.md).

## Points where choices diverged (trade-offs)
| Point | Options | Rule of thumb |
|---|---|---|
| Reference to a Manager | Lookup function / `@editable` entity reference | Lookup function if placed via MCP or AI. @editable if a human wants to link explicitly (combine with missing-setting detection) |
| Waiting for a dependency to initialize | Fixed `Sleep(0.1)` / one-frame `Sleep(0.0)` / Await a ready event | Await an event for new work. Sleep is a stopgap |
| Player state | Set of string IDs / state enum / view under a slot entity | ID set + reference counting if you hold several states at once or write conditions declaratively. Enum if simple |
| Progress control | Three-layer hooks / node tree / Step approach | Step for single-line stages, node tree if there are branches or mode selection, three layers for round repetition combined with multiple actions |
| Polymorphic settings | `@editable` polymorphic array / child entities / one Action per entity | Child entities if MCP editing is needed. A polymorphic array is fine if editor-only |
| Order of children | Placement order / `Order` field | Use `Order`, and do not rely on the return order of Find-style calls or GetEntities |
| Dependence on `OnEndSimulation` | Treated as a fallback / the main cleanup | Do not rely on just one; clean up idempotently in both (see [Component lifecycle](ComponentLifecycle.md)) |

## Estimated ease of adding and removing
The subject is "round-based play, per-player score, coins that vanish when taken, a zone that awards points while you are inside, and a HUD". Each design was written once in v43.00, up to the build and the placement in the editor, without a play session, so the line and step counts below are rough; read only the trend. The four designs are Unity-style (Manager + @editable references + a registration array), ECS-style (data components + a group of systems at the root), the System / Kit approach (System folders + base and Kit + node-tree progress + slot), and custom (a ledger at the game root + ancestor search + a ready event, feature = folder).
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
- MCP could not write tags on `tag_component` (in v43.x; see item 11 of [@editable design](EditableDesign.md)), so if you build through MCP, find things by component type and ancestor search rather than tag search.
- Finding the "one in the world" by searching the whole world mixes things up when the same subject is placed in two areas. Finding it by ancestor search from the game root keeps each area independent.

## Anti-patterns (common pitfalls)
- SendDown from directly under the root, which does not reach siblings.
- Consuming a global broadcast event, so receivers become order-dependent.
- Discarding the cancelable, which leads to double subscription.
- Placing cleanup where an interruption path skips it.
- Attaching two components of the same base to one entity.

## Related
- [Abstract base component + Kit (derived) pattern](AbstractBaseAndKitPattern.md)
- [Routing scene_event](SceneEventRouting.md)
- [Consuming a scene_event](SceneEventConsumption.md)
- [System / Kit folder and module convention](SystemKitFolderConvention.md)
- [Managing subscriptions and cancelables](SubscriptionAndCancelables.md)
- [Component lifecycle](ComponentLifecycle.md)
- [Lifecycle layers and a single termination path that is always taken](LifecycleLayersAndSingleTermination.md)
- [Patterns for creating per-player entities / objects](PerPlayerEntityPattern.md)
- [Player state tags](PlayerStateTags.md)
- [Using child entities as configuration data](ChildEntitiesAsData.md)
- [Plugin-style extension with a root component plus descendant Actions / public events](EventHubAndActionPlugins.md)
- [Loosely coupled discovery with tags and interface casts](TagAndInterfaceDiscovery.md)
- [Finding a Manager / Registry and declaring dependencies](ManagerAndRegistryLookup.md)
