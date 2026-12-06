# System / Kit folder and module convention

> Summary: One feature = one `<Feature>System` folder = one module. Put derivatives placed in the editor into role-specific `<Role>Kit` subfolders. A two-layer split (shared and project-specific), a list of dependency directions and a standard class header comment reduce misplacement by people and AI. If a Verse folder name collides with the assets.verse name, the build fails with 3593.
> Applies to: UEFN v43.00 | Confidence: Partially verified

## Problem / Background
- Whether a Scene Graph component works depends on where it is placed (editor placement or runtime creation), parent/child rules, what must be on the same entity and what must exist once in the world, but this is hard to read from the code.
- Circular dependencies between features make sharing and syncing impossible.

## Solution

### 1. Folder layout
```
<VerseRoot>/
├─ <RootModules>.verse          # <Shared><public> := module{} / <Local><public> := module{}
├─ <Shared>/                    # shared parts synced across projects
│  ├─ <SharedModules>.verse     # lists <Feature>System<public> := module{}
│  └─ <Feature>System/
│     ├─ <Feature>Component.verse   # base, shared functions, runtime-created components
│     ├─ <Feature>Events.verse
│     ├─ <Tooltip>Kit/              # ToolTip and category messages
│     ├─ <Condition>Kit/            # conditions judged from this feature's materials
│     └─ <PlacedDerivative>Kit/ ... # derivatives placed in the editor
└─ <Local>/                     # derivatives, visuals and UI for this project only
   └─ <Feature>System/<Visual>Kit/   # lined up under the same System name
```
- Declare only the System modules. A Kit is a module created automatically from its folder (`using { <Feature>System.<Role>Kit }`).
- References go only from the project-specific layer to the shared layer. When you change the shared layer, record the effect on synced projects (for example values overridden in the editor reverting to defaults) in the design-rules file.

### 2. Put classes created at runtime directly under the System
As a project rule, do not create a class inside a Kit from another System; put **components created at runtime** (a spawner, for example) **directly under the System**. Extract the real behavior into an extension function directly under the System and call it from both the editor-placed version (in a Kit, with @editable) and the runtime-created version (directly under, no @editable). The technical reason for this rule (whether a class inside a Kit can be created from outside) has not been confirmed (Unverified).
- When moving folders, move them with UEFN's Move (values set in the editor are not lost).

### 3. List the dependency directions
```
<Spawn>System -> <Activation>System, <Grid>System, <SceneGraphUtil>System, <Player>System
<Action>System -> <Activation>System, <Player>System, <Item>System
```
Stack in one direction from the foundations (Scene Graph search / activation signals / conditions / players / movement) up to higher-level features, and add to the list whenever you add a System.
- Do not write the list by hand; generate it from a tally of `using { XxxSystem }` and look at the diff (a hand-written list goes stale).
- Typical backward flows (from a project with many Systems where many were in one cycle):
  - A common utility (Volume and the like) directly calls a function of the player-management Manager (assigning a state ID) → put an interface or scene_event in the common layer and have the Manager implement it.
  - The player-management Manager takes on the entrances and guidance display of several features (it grows to hundreds of lines) → limit the Manager to join, leave, state ID and team, and move display into each feature's component.
  - An event everybody uses, such as a "global abort notice", is placed in the feature System that needed it first → many Systems depend on that feature, and the common layer ends up depending on it both ways. Put events everybody uses in the common layer.
- Count how many pure foundations (Systems that depend on no other System) remain. A System meant to be a foundation that depends on something higher is where the cycle begins.

### 4. Standard class header comment
```verse
# fragment
# Role: advance to the Target node when the condition is met
# Placement: attach to an entity in the editor (for runtime creation, write "created at runtime")
# Parent: directly under the entity of node_component
# Child: one entity carrying the condition, directly below
# Same entity: none / needed once in the world: player_registry_component
# Prerequisites / notifications: receives condition_changed_event via SendUp
```

### 5. Collect @editable descriptions in a tooltip Kit
```verse
# fragment
# <Tooltip>Kit/CountdownTooltip.verse
CountdownCategory<public><localizes>:message = "Countdown"
SecondsToolTip<public><localizes>:message = "Seconds to count after entering the node. 0 means ..."

# Usage
@editable_number(int):
    ToolTip := SecondsToolTip
    Categories := array{CountdownCategory}
    MinValue := option{1}
    MaxValue := option{600}
Seconds<public>:int = 5
```
In the ToolTip, write the unit, what 0 means, the default, related settings and pitfalls ("nothing happens if you leave the default entity"). Always give numbers Min/Max with `@editable_number`.

### 6. Asset modules
Classify the Verse classes of assets generated by UEFN in a single file into the public modules `Material / Mesh / VFX / UI`.
- Up to v42, asset modules were internal by default and you narrowed visibility by making only the needed levels `<public>`.
- According to the v43.00 release notes, from v43 a module that holds reflected assets is visible from the whole project (Official docs). The classification modules then act less as "visibility control" and more as "a place that avoids name collisions". If names collide, add a qualifier or revisit the using. Unverified (may have changed since v43; how name collisions appear in the editor has not been confirmed).

### 7. Use different names for the Verse folder and the content folder
- Putting `/<Proj>/X/*.verse` makes `X` an internal Verse module. If you also put assets (prefabs, materials) under the same `X`, the generated `<Proj>.assets.verse` cannot reference the modules inside `X`, and the build fails with 3593 (access to an internal module). Build-verified (v43.00)
- Fix: separate the code folder (for example Systems under `Code/`) from the asset folder (for example under `Assets/`) from the start. Moving a .verse file later changes the component's class path, and you must re-attach the placed components (see [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)).
- **The shape of the class path and the impact of refactoring** (Partially verified (v43.00); it is stored as a string in the .uasset of the level entity): a component is saved as `<code folder>-<System folder>-<class name>` (for example `Code-SpawnSystem-spawn_point_component`). The same holds when you leave the folder as an implicit module without writing a module declaration. Therefore:
  | Change | Effect on placed entities |
  |---|---|
  | Split a file or rename a file within the same folder | **None** (the class path does not change). Splitting a large file starts here |
  | Rename a class, move it between folders, or rename a folder | **References break.** Place the new class, then delete the old one (see 1 in [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)) |
  To check the impact, first count which class is placed on which entity with `grep -aoh "<code folder>-[A-Za-z]*System-[a-z_]*component" <entity>.uasset`.

## Anti-patterns
- Putting a component that must be created at runtime in a Kit.
- Not recording dependencies between features, and letting the shared layer reference the project-specific layer.
- Moving @editable from directly on the component into a settings class without recording that placed override values revert to defaults.

## Related
- [05_Tooling_AIWorkflow/McpEntityAndActorQuirks](../05_Tooling_AIWorkflow/McpEntityAndActorQuirks.md)
- [05_Tooling_AIWorkflow/AiSafeChangeAndDeletion](../05_Tooling_AIWorkflow/AiSafeChangeAndDeletion.md)
- [AbstractBaseAndKitPattern](AbstractBaseAndKitPattern.md)
