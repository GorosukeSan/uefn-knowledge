# NPC spawners and controlling NPCs

> Summary: Initialization timing when controlling `npc_spawner_device` from Verse / Scene Graph, the problem that Behavior cannot be fetched right after spawning, how to choose movement and attack APIs, and a pattern that spawns at round start with `SpawnAt` on a tag-found spawner.
> Applies to: UEFN v44.10 | Confidence: Partially verified. The only v44.10 content is the `guard_template` line in section 7 and sections 10 and 11 (release notes, official docs); the rest is up to v43

## Problem / Background
- Right after `SpawnAt`, `GetNPCBehavior[]` and the Character may not resolve yet. A single `Sleep(0.0)` is not enough. After an NPC is defeated, Behavior may also be impossible to fetch.
- `guard_actions_component` is only for guard-type NPCs; on a Custom-type NPC it silently does nothing. `Attack` assumes the target has been detected.
- Override values on an NPC definition that come from a CSV arrive a little after spawning (sometimes after OnBegin).

## Solution

### 1. Spawner prerequisites and initialization
- Device side: "Enabled at game start" OFF, "Spawn on enable" ON, "Eliminate NPCs on disable" ON.
- Verse side: call `Disable()` in `OnSimulate` (not OnBegin, to wait for the device to be ready). On start, `Reset()` then `Enable()`; on end, `Disable()` then `DespawnAll(false)`.

### 2. Retry a finite number of times right after spawning, and keep what you got
- Retry about 20 times at 0.1-second intervals. If you decide it failed after one frame, you can no longer track the NPC.
- Keep the Behavior / Character you obtained when tracking started (they cannot be fetched after defeat). Log a failure only once per NPC.

### 3. Move with `npc_actions_component.NavigateTo`
- Use `npc_actions_component`, common to all NPCs. For an attack: `StopNavigation`, then Damage (the Instigator is the NPC's fort_character), then wait (at least 0.1 seconds).
- When using the guard API on a guard type, first get close with `NavigateTo(MakeNavigationTarget(Agent), ?ReachRadius := 500.0)` and then call `Attack(Target)`. `MoveInRangeToAttack()` needs a "currently recognized target", so it cannot serve as a fallback when `Attack` fails (confirmed with the v43.00 digest and in a live session).
- Put a timeout on the thinking loop with `race { action + Sleep(Interval) / Sleep(Interval*2) }` to prevent hangs. If there is no target, **call `Tether(position, radius)` at your own position and then `RoamAround()`**. As the digest comment says, "Tether decides the radius; without it the NPC goes anywhere" (confirmed with the v43.00 digest and in a live session).
- Switch the chase target only "when the new one is closer than the current one by at least a margin" (hysteresis). Exclude a target whose movement failed from candidates for a few seconds. Choose again only when `NavigateTo` ended with an error.

### 4. Handling status overrides that arrive late
- Keep the multiplier already applied, and when a value arrives, multiply again only by the difference "target / applied".
- If an NPC's max shield is 0, shield regeneration has no effect.

### 5. Checking surroundings
- Verse has no dedicated raycast (as of v43.00). Sweep `FindSweepHits` in several directions (`FindOverlapHits` also returns the floor).

### 6. Spawn at round start with `SpawnAt` on a tag-found spawner (Partially verified (v43.00, live session))
- To spawn an NPC at "my own entity's position" from a Scene Graph component, do not hold the spawner as an `@editable` device reference. Instead, find spawners that carry a **Verse tag** (`class(tag){}`) with `FindCreativeObjectsWithTag(spawner_tag)` then `npc_spawner_device[Object]`, and use the nearest one within SearchRadius (there are cases where device references cannot be set from MCP or are not saved; [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)).
- Do not let the device spawn automatically: "Enabled at game start" off, "Spawn on enable" off, "Spawn on timer" off, spawn limit 1. Spawn only with Verse `Spawner.SpawnAt(position)` (returns `?agent`).
- Spawn at round start (`fort_round_manager.SubscribeRoundStarted`), and do not respawn if the previous round's NPC is still `GetFortCharacter[].IsActive[]` (no double spawn). To clean up accompanying settings (such as a conversation channel), do it separately at round end (`SubscribeRoundEnded`) and do not clear the NPC reference.
- A complete sample that goes as far as the caller of `SpawnAt` (type-checked, v44.00).
```verse
using { /Fortnite.com/Characters }
using { /Fortnite.com/Devices }
using { /Fortnite.com/Game }
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Verse.org/SceneGraph }
using { /Verse.org/SpatialMath }
using { /UnrealEngine.com/Temporary/SpatialMath }

# Verse tag to put on the spawners
spawner_tag<public> := class(tag){}

npc_round_spawn_component<public> := class<final_super>(component):
    # Only use spawners within this distance (meters) of this entity
    @editable
    var SpawnerSearchRadius<public>:float = 10.0

    var RoundCancelables:[]cancelable = array{}
    var CurrentNpc:?agent = false

    # Who calls it: OnSimulate subscribes to the round manager
    OnSimulate<override>()<suspends>:void =
        if (Manager := Entity.GetFortRoundManager[]):
            set RoundCancelables = array{Manager.SubscribeRoundStarted(OnRoundStarted)}

    OnEndSimulation<override>():void =
        for (C : RoundCancelables):
            C.Cancel()
        set RoundCancelables = array{}
        (super:)OnEndSimulation()

    # To clean up accompanying settings (conversation channels, etc.) at round end, write it in a separate function on SubscribeRoundEnded.
    # Do not clear CurrentNpc (clearing it would stop "do not respawn if alive" from working in the next round)

    # Round start: do not spawn again if the previous round's NPC is still alive. Spawn again only when it is gone (IsActive[] fails)
    OnRoundStarted()<suspends>:void =
        if (Character := CurrentNpc?.GetFortCharacter[], Character.IsActive[]):
            return
        Here := Entity.GetGlobalTransform().Translation
        if (Spawner := FindSpawner[Here]):
            # SpawnAt returns ?agent (digest declaration). If false, CurrentNpc is empty too and the next round spawns again
            Spawned := Spawner.SpawnAt(Here)
            set CurrentNpc = Spawned

    # Positions use /Verse.org/SpatialMath (meters).
    # Object.GetTransform() returns /UnrealEngine.com/Temporary/SpatialMath (cm), so convert with FromVector3 before measuring the distance
    FindSpawner(Position:(/Verse.org/SpatialMath:)vector3)<decides><transacts>:npc_spawner_device =
        var Best:?npc_spawner_device = false
        var BestDistance:float = SpawnerSearchRadius
        for (Object : Entity.FindCreativeObjectsWithTag(spawner_tag), Candidate := npc_spawner_device[Object]):
            CandidatePosition := FromVector3(Object.GetTransform().Translation)
            Gap := Distance(CandidatePosition, Position)
            if (Gap <= BestDistance):
                set Best = option{Candidate}
                set BestDistance = Gap
        Best?
```
- Watch the position types: `SpawnAt` and `Entity.GetGlobalTransform()` use `/Verse.org/SpatialMath` (meters), while `Object.GetTransform()` uses `/UnrealEngine.com/Temporary/SpatialMath` (cm). Mixing them in `Distance` is an error, so align them with `FromVector3` before measuring (declarations in the v44.00 digest).
- Read the spawned NPC's components (`persona_component`, `npc_actions_component`, `guard_actions_component`) with `NpcAgent.GetComponent[...]`, or the first result of `FindDescendantComponents` if that fails. For AI-conversation NPCs see [ConversationsAndPersonaNpc](ConversationsAndPersonaNpc.md).
- **If the NPC definition has no Verse `npc_behavior` specified, all of these `GetComponent` calls fail** (Partially verified (v43.00, live session)). Even for an NPC that needs no behavior, create an empty behavior that only does `Sleep(Inf)` in `OnBegin` and specify it in the definition.
- Choosing between 1 and 6: use 1 (Enable / Disable) to spawn and remove everything in bulk at game start/end; use 6 (SpawnAt) to decide the position per pedestal and spawn one at a time.

### 7. Animals can be spawned without a spawner
- Boars, wolves, chickens and raptors appear with AI if you create `boar_template{}` etc. in Verse and `AddEntities` them (Partially verified (v43.00, live session)). Humanoid NPCs still use spawners. Details in [WildlifeEntities](WildlifeEntities.md).
- The v44.00 digest contains a humanoid `guard_template` (an entity prefab of a guard whose look creators can change), but it is `@experimental`. Outfits on NPCs are also experimental and cannot be published (digest and release notes, v44.00). The animal `*_template` types also remain `@experimental` in v44.00. In a v44.10 live session, `guard_template{}` spawned from Verse walked with `NavigateTo` (Partially verified (v44.10); it cannot be published).
- A known HealthPipeline limitation stated in the v44.00 release notes: Fortnite health (`fort_health`, etc.) works only on NPC-template entities. For your own entities, keep health in your own pool (→ [HealthPipeline](HealthPipeline.md)).
- The v44.00 digest exposes `npc_actions_component.DefaultMovementType` (`var<private>`, `<protected>`). It can only be read from derived classes and cannot be changed from outside.

### 8. Paths that stall NPC spawning, and safety nets (Unverified)
- Paths that can stall: (1) The character cannot be fetched right after spawning, so the wait for defeat never completes, and the entry stays in the list and fills the limit. (2) The round is cut short during the spawn await, so the spawned enemy is not recorded and fills the spawner's limit. (3) The Spawn call never returns and the loop stops.
- Countermeasures: finite retry for fetching (2). Do spawning and recording together in a place that is not caught by the cut-off. Put a timeout (for example 10 seconds) on the Spawn wait.
- Separately from the list, add a watchdog that counts actual characters every second, and when 0 lasts longer than "spawn interval plus margin", stop and restart the spawn process (re-fetch spawners, clean up stranded NPCs).

### 9. Mix-ups in NPC size and definitions (Unverified)
- **Changing an entity's scale from Verse makes the feet float** (an inference from code and images; not observed in a live session). Multiplying a scale at spawn scaled around the body center, so the feet shifted and looked floating. The safer policy is to decide NPC size with the Scale modifier in the NPC character definition and not change it from Verse. The engine-side modifier and the Verse multiplier multiply together (→ [ItemsInventoryAndClassSetup](ItemsInventoryAndClassSetup.md), item 5).
- To check whether a value such as size has two sources, cross-check four places: the code, the data (CSV, etc.), the modifier on the NPC definition asset together with the Verse Behavior's value, and the prefab. There was a case where the source quietly moved from the asset to Verse and the history of the change was not recorded.
- An NPC definition (`npc_character_definition`) cannot be compared for equality in Verse (comparing the type is a build error). To count by kind, use another clue such as a key name on the data side. You may also give the definition an enum that represents the kind.
- NPC variants that look identical (a strong type and a tank type using prefabs with the same look) mislead observation. Show the kind name from the log on screen too, to tell them apart. Even if the data (CSV, JSON, level settings) all match, the Behavior class on the NPC definition asset may be misconfigured. Read several definitions at once with Python and compare them.

### 10. NPC behaviour API changes in v44.10 (official release notes; not observed in a live session)
- The NPC behaviour API now treats NPCs as part of Scene Graph through `npc_actions_component`.
- The `navigable` (spelled `navigatable` in the digest), `focus_interface` and `fort_leashable` drivers were retired (release notes; the three declarations remain in the v44.10 digest).
- The replacement is `npc_actions_component` (`guard_actions_component` is for guards). Check code that used the old drivers against the digest differences and a build before rewriting.
- On versions before v44.00, a Verse runtime error during an NPC action crashed the server (fixed in the v44.00 release notes). The error itself still needs fixing.

### 11. How to move NPCs and spawner settings (official docs; not observed in a live session)
- **Movement and gaze (`npc_actions_component`)**: get it with `GetComponent[npc_actions_component]` from the `fort_character` obtained with `GetFortCharacter[]`. `NavigateTo` (make a `navigation_target` from an agent or a position) and `Focus` work for Custom, Guard and Wildlife. `NavigateTo` returns a `result` carrying the kind of success or failure.
- `Focus(Pos)` has `?LockFocus` true by default, and the call does not complete. Put it in a `race` with other actions and end each block with the same `result` type.
- **Leash (radius of the post) is guard only**: get it with `GetComponent[guard_actions_component]` and use `Tether(position, radius)` / `Tether(entity, radius)` / `Untether()`. In the official docs as of v44.10 it is not usable for Custom and Wildlife. There are two radii, inner and outer (cm).
- Only guards can equip items and fight. The inventory modifier is also guard only. Character Cosmetic Retargeting is for Guard and Custom only.
- If you rename or delete a Verse NPC behaviour class, spawners and NPC definitions using it keep the saved value as a placeholder (see the official Data Recovery System page for the fix).
- **Spawner settings** (the device is Beta: publishable but may break with changes): `Spawn Count` is how many can exist at once; one activation spawns one at a time. `Total Spawn Limit` (when `Allow Infinite Spawn` is false) is a lifetime cap, restorable with `Reset Total Spawn Count`. `Spawn Through Walls` defaults to true and `Despawn AIs When Disabled` to false. The spawner's `Additional NPC Character Modifiers` override the definition's modifiers. `NPC Behavior Script Override` swaps the definition's behaviour.
- A Character device can be interacted with only when `Interact Type` is `Send Event Only`. `Character Slot` lets a Character Device Controller operate several together. `Use Live Link` is editor only.
- Character devices and guard spawners are for simple single characters and limited to Fortnite outfits. NPCs with your own meshes use the NPC spawner with a Custom definition. Characters with IP can be used only in projects dedicated to that IP.
- A Sidekick is chosen with the Cosmetic modifier of a Custom definition, and its behaviour is built with the Sidekick API.

## Anti-patterns
- Falling back to `MoveInRangeToAttack` when `Attack` fails (there is no target, so it fails the same way; get close with `NavigateTo` first).
- `RoamAround` without a Tether (the NPC goes anywhere).
- A component that directly inherits a base class is never picked up by `FindDescendantComponents(specific base)` and never runs (check which type you are searching for).
- Placing an NPC spawner on a teleport landing point (→ [TeleportAndStasis](TeleportAndStasis.md)).
- Handling an NPC definition with no behavior specified from Verse (every `GetComponent` fails; specify an empty `npc_behavior`).

## Related
- [WildlifeEntities](WildlifeEntities.md)
- [ConversationsAndPersonaNpc](ConversationsAndPersonaNpc.md)
- [HealthPipeline](HealthPipeline.md)
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)
- [TeleportAndStasis](TeleportAndStasis.md)
