# Reading, writing and changing the schema of save data (persistable)

> Summary: Keep all save data in a single `weak_map(player, save_data)` and touch it only through two entry points (Get/Set) that are `<decides><transacts>` and check `IsActive`. Update by copying every field through a `<constructor>` and overriding a few. A persistable type cannot hold an entity (3662), and removing a field breaks existing saves. From v44.10, a player fails to join when a saved record cannot be loaded (release notes). Refer to this when writing or changing persistence code.
> Applies to: UEFN v43.00 | Confidence: Official docs

## Problem / Background
- Reading or writing a persistent weak_map with a player who has already left as the key ends in a runtime error. This is most likely in end-of-game handling (rewards, purchases, equipment) right after a mid-game disconnect.
- `player` has no `IsValid` (3506). `IsValid` is a method of `invalidatable`. What player has is `IsActive<reads><decides>` (declaration in the digest: "succeeds when the player can be used as a key of a module-level var weak_map").
- Nothing can be written after the player leaves, so changes made since the last periodic save are lost.
- Right after joining, the inventory and similar data are empty; a periodic save at that point overwrites the real data with empty data.

## Solution
### 1. Only two entry points, with IsActive first
```verse
# fragment (the whole is in the complete example in 2)
save_data := class<final><persistable>:
    DataVersion:int = 1             # use a literal as the default (a constant from the same module caused a linker cycle)
    Coins:int = 0
    Unlocked:[]string = array{}

var SaveData:weak_map(player, save_data) = map{}

GetSaveData<public>(Player:player)<decides><transacts>:save_data =
    Player.IsActive[]
    if (Data := SaveData[Player]) then Data
    else:
        New := save_data{}
        set SaveData[Player] = New   # do not swallow the failure
        New

SetSaveData<public>(Player:player, Data:save_data)<decides><transacts>:void =
    Player.IsActive[]
    set SaveData[Player] = Data
```
- Disputed: the official docs forbid calling functions in an initializer but do not forbid referencing a constant. "Using a constant from the same module as a default caused a linker cycle" is an observation from a real project; whether it is specific to persistable or a general restriction is not confirmed. Using a literal default satisfies both readings.
- Because the entry points are `<decides>`, callers cannot build without handling failure, so a check cannot be forgotten.
- Public functions (`GetCoins` and similar) decide the failure default (0 / false / empty / failure enum) internally and do not make callers check.

### 2. Update by copying in a constructor and overriding a few fields
An example combining 1 and 2. Updates take the "commit only when everything succeeds" form (`AddCoins`), and the public read takes the "fall back to a default on failure" form (`GetCoins`).
```verse
using { /Verse.org/Simulation }

# The save data type. Write defaults as literals
save_data<public> := class<final><persistable>:
    DataVersion<public>:int = 1
    Coins<public>:int = 0
    Unlocked<public>:[]string = array{}

# The storage is one weak_map directly in the module. Only the two entry points below touch it
var SaveData:weak_map(player, save_data) = map{}

# Entry point 1: read. Fails if the player has left. Creates the record only the first time
GetSaveData<public>(Player:player)<decides><transacts>:save_data =
    Player.IsActive[]
    if (Data := SaveData[Player]):
        Data
    else:
        New := save_data{}
        set SaveData[Player] = New   # do not swallow the failure
        New

# Entry point 2: write. Fails if the player has left
SetSaveData<public>(Player:player, Data:save_data)<decides><transacts>:void =
    Player.IsActive[]
    set SaveData[Player] = Data

# A constructor that copies every field. Called from a <decides><transacts> entry point, so <transacts> is required
MakeSaveData<public><constructor>(Src:save_data)<transacts> := save_data:
    DataVersion := Src.DataVersion
    Coins := Src.Coins
    Unlocked := Src.Unlocked

# When it must commit only if everything succeeds: on failure the write is undone too
AddCoins<public>(Player:player, Amount:int)<decides><transacts>:void =
    Current := GetSaveData[Player]
    # Do not write the archetype directly in the function argument; build it in a local first
    Updated := save_data:
        Coins := Current.Coins + Amount      # the value written before delegation remains
        MakeSaveData<constructor>(Current)
    SetSaveData[Player, Updated]

# When failure should fall back to a default: the public function decides the default internally and does not make callers check
GetCoins<public>(Player:player)<transacts>:int =
    if (Data := GetSaveData[Player]):
        Data.Coins
    else:
        0

# The calling class. Call GiveReward from the reward code
coin_rewarder<public> := class:
    GiveReward<public>(Player:player, Amount:int):void =
        if (AddCoins[Player, Amount]):
            Print("coins {GetCoins(Player)}")
        else:
            Print("could not save (the player left, etc.)")
```
(type-checked, v44.00)
- Writing an indented archetype directly as a function argument (breaking the line after `SetSaveData[Player, save_data:` and listing fields) is the same form that gave an error in a UEFN build (-> "Expression style" in [CodingConventions](CodingConventions.md)). Build it in a local first and pass that, as in the example above.
- **When you add a field, always add it to the copy constructor too.** If you forget, that value returns to its default on every other update.
- A `Coins` written before the delegation stays and is not overwritten by `Coins := Src.Coins` in the copy constructor. Verified (v43.00: inside a `<constructor>` function, writing a field and then delegating to a constructor of the same class kept the earlier values, A=1 and B=99). This differs from the official docs ("initialization before the delegation is ignored"), but the editor behavior wins (-> [ClassInitialization](ClassInitialization.md)).
- Put related values (currency and unlock flags) into a single Set so the update is atomic (-> [AtomicTransactions](AtomicTransactions.md)).

### 3. Initialize in one place, on join
Initialize from both the mid-game join notification and the scan of players already present at start. Never overwrite an existing record. The join notification can also arrive for players already present at start, so beware of double handling.

### 4. Use only types that can be persisted (3662)
`entity` / `concrete_subtype(entity)` are not allowed. Store items and similar as `[string]int` (ID string -> count) and look up the prefab from an ID -> prefab table when restoring.

### 5. Rules for schema changes
- Adding a field with a default value lets existing saves load as they are.
- Removing or renaming a field makes existing saves unreadable. Do not do it after publishing (even before publishing, confirm there are zero references).
- Keep a `DataVersion` to prepare for future migration.
- Make saved IDs an `enum<open><persistable>` so values can be added later (official docs: a closed `enum<persistable>` cannot get new values after publishing and cannot be changed to open). Do not delete retired values; handle them with a "disabled list". Settle the spelling of enum values before publishing.

### 6. Do not save until restoration is finished
Stop periodic saving until the restoration right after joining is complete. If the next join/leave arrives during restoration, stop the old process with a generation number (-> [SpawnGenerationGuard](SpawnGenerationGuard.md)).

### 7. Do not write store-purchase (entitlement) ownership into the save
Epic is the source of truth for ownership. At session start and on mid-game join, check with `GetPurchasedEntitlements(Player, concrete entitlement type)<suspends>` in `/UnrealEngine.com/Marketplace` (the `/Fortnite.com/Marketplace` version is `@deprecated`; the digest states that passing the base `entitlement` never returns -> [ApiBehaviorGotchas](ApiBehaviorGotchas.md)) and unlock only for that session. Equipment restoration right after joining runs before the ownership check, so restore again once the check completes.

### 8. Additions from the official docs
- (Official docs) When a player joins, their saved data is loaded into every persistent weak_map at module scope. Read as "use it if present, otherwise the default" to cover players with no saved data (supports the Get in 1).
- (Official docs) Updates do not mutate a var field; build a new value and `set` it (supports 2).
- (Official docs) An int is saved as at most 64 bits. Out of range is a runtime error, so check the range of accumulated values.
- Type requirements and what can change after publishing -> [PersistableTypeRules](PersistableTypeRules.md). Limits are in [WeakMapScopes](WeakMapScopes.md) (build-verified on v43.00).

### 9. When loading fails, the player also fails to join (official docs: v44.10 release notes; not verified in a session)
- From v44.10, a saved record that fails to deserialize is treated as a load failure, and the player fails to join.
- Up to v44.00, a failure was reported as success, the player started with nothing loaded, and the next save overwrote the original record.
- The countermeasure is section 5: do not break the type after publishing (→ [PersistableTypeRules](PersistableTypeRules.md), section 6). Test this only on a test island, never on a published one.

### 10. VerseVM persistence fixes (official docs: v44.00 release notes; not verified in a session)
- Persisting a `void` value was fixed on VerseVM and is now compatible between BPVM and VerseVM.
- A bug was fixed on VerseVM where adding a new key to a persisted map did not always trigger a save. If, on VerseVM before v44.00, "I added a new key but it was not saved", this bug is a possible cause.

## Anti-patterns
- Reading and writing `SaveData[Player]` directly in many places.
- Extending "create if missing" to runtime state other than save data (missing setup becomes invisible -> [OutcomeTypes](OutcomeTypes.md)). Only the save Get creates on first access, as an exception.
- Writing `if (Player.IsValid[])` (it does not exist).

## Related
- [PersistableTypeRules](PersistableTypeRules.md)
- [WeakMapScopes](WeakMapScopes.md)
- [OutcomeTypes](OutcomeTypes.md)
- [AtomicTransactions](AtomicTransactions.md)
- [ClassInitialization](ClassInitialization.md)
- [SpawnGenerationGuard](SpawnGenerationGuard.md)
- [ApiBehaviorGotchas](ApiBehaviorGotchas.md)
