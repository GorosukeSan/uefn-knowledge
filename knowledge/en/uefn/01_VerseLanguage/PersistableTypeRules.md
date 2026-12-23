# Requirements for persistable types and rules for schema changes

> Summary: A persisted type is `class<final><persistable>` (or a persistable struct / enum); var fields, a parent class, interfaces, unique and parametric types are all disallowed. An int is limited to 64 bits. After publishing you cannot delete or change types; the only additions allowed are "fields with defaults on a class" and "values on an open enum". Refer to this when designing a save-data type (the read/write entry points are in [SaveDataPatterns](SaveDataPatterns.md)).
> Applies to: UEFN v43.00 | Confidence: Official docs

## Problem / Background
- If even one persistable requirement is missed it is an error, and the diagnostic differs by requirement (3582 is a function call in an initializer).
- You will want to include types that cannot be saved (entity, player, interfaces and so on).
- The shape of save data cannot be reverted after publishing, and is effectively fixed at the first release.

## Solution
### 1. Requirements for a persistable class (official docs)
| Requirement | On violation |
|---|---|
| Add `<final>` | error |
| Do not add `<unique>` | error |
| No parent class or interface | error |
| No var fields | error |
| Not parametric (same for struct) | error |
| No function calls in field initializers | 3582 |
```verse
# fragment
profile_data := class<final><persistable>:
    Version:int = 1
    Coins:int = 0
    Owned:[]string = array{}
```

### 2. Types usable for fields (official docs)
- Usable: logic, int, float, string, char, char32, arrays / maps / options / tuples of those, and user-defined classes / structs / enums marked `<persistable>`.
- Not usable (all errors; 3662 when you put in an `entity`): any, comparable, type, rational, function types, weak_map, interface types, and enums / classes / structs without `<persistable>`. References to player or entity cannot be saved either, so replace them with something like an ID string (-> [SaveDataPatterns](SaveDataPatterns.md)).

### 3. int is limited to 64 bits (official docs)
A Verse int is arbitrary precision, but is a signed 64-bit value when saved. Serializing an out-of-range value is a runtime error. It tends not to appear in tests and to crash in production, so check the range of accumulated values before saving or clamp them.

### 4. Updates rebuild the whole value (official docs)
Since there are no var fields, build a new instance with only some parts changed and replace it with `set Map[Key] = New`. The replacement happens once. `set Map[K] = V` can fail, so write it inside a `<decides>` function or as `if (set ...) {}`. Updates take part in rollback on failure. If the value is an array, element-level updates such as `set Map[K][0] = ...` are possible.

An example combining 1 to 4 (for how to build the read/write entry points, see [SaveDataPatterns](SaveDataPatterns.md)):
```verse
using { /Verse.org/Simulation }

# Make saved kinds an open enum (values can be added after publishing)
reward_kind<public> := enum<open><persistable>:
    Coin
    Gem

# A small group of values that will not gain fields later may be a struct (a struct cannot gain fields after publishing)
grid_pos<public> := struct<persistable>:
    X<public>:int = 0
    Y<public>:int = 0

# The save data itself is class<final><persistable>. No var, parent class or <unique>. Defaults are literals
profile_data<public> := class<final><persistable>:
    Version<public>:int = 1
    Coins<public>:int = 0
    LastReward<public>:?reward_kind = false
    Checkpoint<public>:grid_pos = grid_pos{}

# The storage is a weak_map directly in the module
var Profiles:weak_map(player, profile_data) = map{}

# Upper limit for the saved value (decided by the game, within 64 bits)
MaxCoins<public>:int = 1000000000

# Updates rebuild the whole value. Returns a new instance with every field written
WithReward<public>(Src:profile_data, Kind:reward_kind, Amount:int)<transacts>:profile_data =
    profile_data:
        Version := Src.Version
        Coins := Min(Src.Coins + Amount, MaxCoins)   # clamp before saving
        LastReward := option{Kind}
        Checkpoint := Src.Checkpoint

# Records a reward. Call it in an if condition from the reward code; on failure the write is undone too
SaveReward<public>(Player:player, Kind:reward_kind, Amount:int)<decides><transacts>:void =
    Player.IsActive[]
    Current := Profiles[Player] or profile_data{}   # default if nothing is saved yet
    set Profiles[Player] = WithReward(Current, Kind, Amount)
```
(type-checked, v44.00)

### 5. Where it is stored (official docs)
- A module-scope `var X:weak_map(player, t)`. When a player joins, their saved data is loaded into all persistent weak_maps. Rewriting one key saves that value for the next session.
- To cover players with no saved data, always read as "use it if present, otherwise the default".
- Data for all players is loaded at join, so keep the data per player small.
- A persistent weak_map cannot be read as a whole or replaced entirely with `set M = map{}` (one entry at a time).
- Count limit: 6 persistent vars per project, of which weak_maps with a non-class value are limited to 3. Exceeding it gives 3502 (Build-verified, v43.00 -> [WeakMapScopes](WeakMapScopes.md)). Do not split simple values into separate weak_maps; hold them as fields of one persistable class.

### 6. What can and cannot change after publishing (official docs)
| Kind | Can | Cannot |
|---|---|---|
| persistable class | add a field with a default (old data is filled with the default) | delete a field or change its type |
| persistable struct | — | add or delete fields |
| `enum<open><persistable>` | add values | delete values |
| `enum<persistable>` (closed) | — | add values, or change to open |
| `<persistable>` attribute | — | add or remove on an already-published type |
| persistent variable (module weak_map) | add | delete or change type |
| type alias / module alias | add / delete | — |
- Design data that is expected to grow with a class (not a struct), a version field and open enums.
- From v44.10, when loading (deserializing) a saved record fails, that player also fails to join (official docs: v44.10 release notes; not verified in a session). Making a change from the "cannot" column after publishing may therefore show up as players with records being unable to join (Unverified; → [SaveDataPatterns](SaveDataPatterns.md), section 9).
- Unverified: how far these rules are enforced when publishing a UEFN island (whether publishing errors out, or existing saves become unreadable) is not confirmed. Design on the assumption that you will not do any of these either way.

## Anti-patterns
- Making save data a struct (fields cannot be added later).
- Making the enum of saved IDs closed.
- Saving a cumulative score with no upper-limit check.
- Making something persistable "for now" and planning to remove it later.

## Related
- [SaveDataPatterns](SaveDataPatterns.md)
- [WeakMapScopes](WeakMapScopes.md)
- [EqualityAndNumericPitfalls](EqualityAndNumericPitfalls.md)
