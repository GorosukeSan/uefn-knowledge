# Choosing a weak_map key (player is persistent, session is runtime)

> Summary: A module-scope `var X:weak_map(player, T)` is treated as persistent data (save data), and T must be persistable (3502). Put runtime-only per-player data and singleton entry points in `weak_map(session, T)`. Persistent vars are limited to 6 per project, and weak_maps whose value is not a class to 3 (Build-verified, v43.00). Refer to this when placing global state at module scope.
> Applies to: UEFN v43.00 | Confidence: Build-verified (v43.00)

## Problem / Background
- Putting a non-persistable value such as a component or an array into a module-scope `weak_map(player, ...)` gives 3502.
- You want to share a singleton (an entry point, an event hub) between components, but the only place in Verse for a global mutable object is a module-scope weak_map.
- The number of module-scope persistent weak_maps (persistent vars) is limited, and exceeding it gives 3502 at build time (see 5 below).

## Solution
### 1. Persistent data = `weak_map(player, persistable_class)`
Put only save data there. Details in [SaveDataPatterns](SaveDataPatterns.md).

### 2. A session-wide global entry point = `weak_map(session, T)`
```verse
using { /Verse.org/Simulation }

# Kinds of game action
game_action<public> := enum:
    Scored
    Eliminated

# A hub that receives actions. One per session, shared by logging and display components
event_hub<public> := class:
    ActionEvent<public>:event(game_action) = event(game_action){}

    Receive<public>(Action:game_action):void =
        ActionEvent.Signal(Action)

# A session-wide global entry point (placed directly in a module; not persisted)
var Hubs:weak_map(session, event_hub) = map{}

# The side that creates the hub (the game manager) calls this once at start
RegisterHub<public>(Hub:event_hub):void =
    if (set Hubs[GetSession()] = Hub) {}

# Called by the side that reports an action
Report<public>(Action:game_action):void =
    if (Hub := Hubs[GetSession()]):      # do nothing if not registered
        Hub.Receive(Action)

# An example receiver. Call WatchActions from the display code (a suspends context)
action_logger<public> := class:
    WatchActions<public>()<suspends>:void =
        if (Hub := Hubs[GetSession()]):
            loop:
                Action := Hub.ActionEvent.Await()
                case (Action):
                    game_action.Scored => Print("scored")
                    game_action.Eliminated => Print("eliminated")
```
(type-checked, v44.00)
- If you give the session data an `event` for change notification, display and analytics code can subscribe (Await) without depending on save processing.
- **Do not assume it is cleared every round.** The digest (v44.00) describes `session` as one per round, but warns against relying on per-round behaviour. There is also a record of a `weak_map(session, int)` value surviving into the next round (Unverified; a public post as of 2023-08). To work either way, reset at round start yourself any value that should be reset per round.

### 3. Runtime per-player data = a player map inside a session key
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Runtime-only per-player data. Holds a player map inside the session key (not persisted)
var Runtime:weak_map(session, [player][]component) = map{}

# Remembers a component added to a player. Called from the code that adds it
RememberComponent<public>(Player:player, Added:component):void =
    Current := Runtime[GetSession()] or map{}
    Owned := Current[Player] or array{}
    var Updated:[player][]component = Current
    if (set Updated[Player] = Owned + array{Added}) {}
    if (set Runtime[GetSession()] = Updated) {}   # writes are failable expressions (4)

# Returns the remembered components. An empty array if there are none
ComponentsOf<public>(Player:player)<transacts>:[]component =
    if (Current := Runtime[GetSession()], Owned := Current[Player]):
        Owned
    else:
        array{}
```
(type-checked, v44.00)

### 4. Writes are failable expressions
`set M[K] = V` can fail, so wrap it as `if (set M[K] = V) {}` or `option{set M[K] = V}`.

### 5. Limits on persistent vars (Build-verified, v43.00)
| Target | Limit | Error when exceeded |
|---|---|---|
| All persistent vars (such as `weak_map(player, class<final><persistable>)` with a class value) | **6 per project**, not per module (putting 4 in each of two modules counts as 8 total) | 3502 `Only 6 persistent 'var's allowed (used N).` (shown on every matching line) |
| Of those, persistent weak_maps whose value type is not a class (such as `weak_map(player, int)`) | **up to 3** | 3502 (with a message to the effect that "making a class the value type lets you add fields later, but an int weak_map can hold only one int") |

- The v43.00 release note "weak_map limit per module 4 -> 6" **can be read as per module, which is misleading**. It is actually counted per project (up to v42 the notes said "4 per module"; how it was counted is unconfirmed).
- Gather save data into one `<persistable>` class (or a few) and extend it by adding fields. Do not split simple values such as ints into separate weak_maps (you hit the cap at 3 and cannot extend later).
- When splitting a design that had been packed into one class to dodge the limit, stay within 6 in total and watch compatibility with existing saves.
- 3502 is also used for exceeding this limit (a catch-all number for "unimplemented language feature"; -> [CompileErrorCodes](CompileErrorCodes.md)).

### 6. Additions from the official docs
- (Official docs) A module-scope `var` cannot be written with a simple type (`var Score:int = 0` is 3502). Only weak_maps whose key type is `player`, `persistent_key` or a session key can be written. This backs up 3502.
- (Official docs) A module-scope weak_map can only be read and written one entry at a time. You cannot read the whole map, replace it with `set M = map{}`, take Length, or iterate. To loop over everyone, keep a separate list of players.
- (Official docs) Updating a weak_map value takes part in rollback on failure.
- Requirements for persisted types -> [PersistableTypeRules](PersistableTypeRules.md).

## Anti-patterns
- Putting temporary player state in a module `weak_map(player, ...)` (3502, or unintended persistence).
- Touching a persistent weak_map with a player who has already left as the key (a runtime error; check with `Player.IsActive[]`).

## Related
- [SaveDataPatterns](SaveDataPatterns.md)
- [PersistableTypeRules](PersistableTypeRules.md)
- [CompileErrorCodes](CompileErrorCodes.md)
