# Referencing creative devices from Verse and managing placement

> Summary: Why to find devices by Verse tag instead of `@editable`, how to write it, retrying while waiting for initialization, adding and removing tags at runtime, naming conventions, and checking placement and setting omissions that the build cannot detect. Read it when using classic devices from a Scene Graph component.
> Applies to: UEFN v43.00

## Problem / Background
- `OnBeginSimulation` runs before the devices are initialized, so devices such as DBNO cannot be obtained, probabilistically. The same goes for device references held in `@editable`: `npc_spawner_device.SpawnAt` called from `OnBeginSimulation` (directly, or immediately through a subscription to an already-started round) failed silently on v43.00. Calling it at the top of a component's `OnSimulate` failed the same way (v44.10, 4 runs).
- An `@editable` device reference on a Scene Graph component sometimes could not pick a device in the level, or the assignment was not saved. With MCP, only non-option `@editable` types can have a device reference written.
- The `@editable` of a duplicated mechanism keeps pointing at the original's device.
- Even when the Verse build passes, missing placement, missing tags and wrong settings are not detected. An entity with 0 tags receives no events.

## Solution

### 0. Start driving devices at round start
- To drive a device from a component, subscribe with `SubscribeRoundStarted` in `OnSimulate` and call the device inside the function you pass. Right as the game starts, devices are not ready yet, even through an `@editable` reference.
- In v44.10, whether called from `OnBeginSimulation` or at the top of `OnSimulate`, `SpawnAt` returned `false`, the event of `Trigger` never arrived, and the position read (0, 0, 0). `Trigger` started working after about 1 second and `SpawnAt` after about 2 to 3 seconds. Inside the round-start function, `SpawnAt` worked on the first call.
- Subscribing to events is fine at the top of `OnSimulate`.
- If you start a round subscription in `OnBeginSimulation` (`SubscribeRoundStarted` runs immediately if already started), its callback runs with the devices uninitialized. Start the subscription itself in `OnSimulate`; you can then call devices inside the function you pass.
- For when to fetch things other than devices (other entities, the Playspace), see item 1 of [What you may fetch at initialization, references that go stale on rebuild, and periodic watchdogs](../02_SceneGraphDesign/InitializationAndSelfHealing.md).

### 1. Tag search + short-interval retry (inside suspends)
- Use an empty class derived from `tag` as the tag, and write an extension function that retries `FindCreativeObjectsWithTag` every 0.1 s for up to 2 s. Put the waiting code inside a suspends context such as `OnSimulate`. Subscribe after it succeeds.
- On timeout, print once with the tag name.
- For a device that should be unique, take the first one, and if there is not exactly one, treat it as an error and do not start (with two devices of the same tag, which one you get is undefined).

(type-checked, v44.00)

```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Fortnite.com/Devices }

zone_device_tag := class(tag){}

# Extension function: wait up to 2 s in 0.1 s steps for a device with the tag to appear
(Owner:creative_device).FindDeviceWithRetry(TagType:castable_subtype(tag))<suspends>:result(creative_object_interface, void) =
    var Found:?creative_object_interface = false
    race:
        Sleep(2.0)
        loop:
            # FindCreativeObjectsWithTag returns a generator, so turn it into an array with for, then index it
            Targets := for (Object : Owner.FindCreativeObjectsWithTag(TagType)) { Object }
            if (Target := Targets[0]):
                set Found = option{Target}
                break
            Sleep(0.1)
    if (Target := Found?):
        MakeSuccess(Target)
    else:
        MakeError()

zone_user_device := class(creative_device):

    # Caller side: wait in a suspends context (for example OnBegin of a creative_device) and use it after success
    OnBegin<override>()<suspends>:void =
        Result := Self.FindDeviceWithRetry(zone_device_tag)
        if (Device := Result.GetSuccess[]):
            Print("Found the device")
        else:
            Print("No device with the tag zone_device_tag was found")
```
- When choosing among several candidates, cast (`npc_spawner_device[Object]`) first and then choose by something such as minimum distance.

### 2. Tags as "abstract parent tag → per-location child tags" + "role marker tags"
- Example: create `area_01_device_tag` … under `area_device_tag<abstract>`, and use a role tag `unload_role_device_tag` on a separate axis. Put several location and role tags on one device, and combine them on the search side with `GetTags().Has[...]`. A Verse class has one parent, so use separate tags for the second axis.
- Order can also be a tag, `..._order_N_tag`. The configuration can be changed by level placement alone without an `@editable` array, and it is easy to set from MCP.
- Tag assignment can be automated with MCP's `add_component(VerseTagMarkupComponent)` + `internalTags`.

### 3. Show "used from Verse" through naming and location
- Example: `<common prefix>_<kind>_<device type>_<purpose>` (the prefix is a fixed string showing it is for Verse references). Decide the kind by how Verse obtains it: `T` = one by tag, `TG` = group by tag, `E` = `@editable`, `TE` = both (removing one breaks the other), `V` = Verse-made device, `N` = no direct reference but works together with a Verse mechanism.
- Gather them in the outliner under a `System/<feature>` folder. If you change the way of referencing, change the name too. Do not add it to non-device actors.

### 4. A "required editor settings table" and a read-only check
- For each device obtained by tag, keep a table of "what to check / required condition / behaviour when missing" in the spec (for example, NPC spawner "enabled at game start" OFF, DBNO placement, Team Settings tag).
- Check tags, class assignments and receiver counts with a check script (read-only). A tag with 0 receivers is a missing setting.
- For duplicated mechanisms, cross-check the `@editable` targets in a list.

### 5. Procedure to place and configure devices with MCP
- `DeviceToolset.PlaceDevice` → `set_device_values` on the returned Actor with settings copied from a sample device → set the label and folder → read back the values and confirm they match. If it fails midway, remove it with `remove_from_scene` and run again. In v44.00 the toolset names were replaced ([API migration when updating UEFN versions](ApiVersionMigration.md)).

### 6. Adding and removing tags on devices and props from Verse (v43.00)
- v43.00 added `AddTag` / `ContainsTag` / `ContainsAnyTag` / `ContainsAllTags` / `RemoveTag` / `RemoveAllTags` / `RemoveAllTagsExcept` to `creative_device` / `creative_object`. All behave as described.
- **Tags added at runtime are also found by `FindCreativeObjectsWithTag`.** After `RemoveTag` they are not found. You can swap role markers ("in use", "assigned to this zone", etc.) at runtime without changing placement.
- `AddTag` returns a `tag_key`. To remove, pass that key to `RemoveTag[Key]` (`<decides>`). To remove everything of a type, use `RemoveAllTags[tag_type]`.

(type-checked, v44.00)

```verse
using { /Verse.org/Simulation }
using { /Verse.org/Simulation/Tags }
using { /Fortnite.com/Devices }

busy_device_tag := class(tag){}

busy_marker_device := class(creative_device):

    var BusyKey : ?tag_key = false

    # Add the in-use marker. The caller does not need the return value (this device remembers the Key)
    MarkBusy(Device:creative_device):void =
        set BusyKey = option{Device.AddTag(busy_device_tag{})}

    # Remove it using the Key from when it was added
    ClearBusy(Device:creative_device):void =
        if (Key := BusyKey?):
            if (Device.RemoveTag[Key]):
                set BusyKey = false
            else:
                Print("The busy tag was already gone")
```
- `ContainsAllTags` succeeds with an empty array, and `ContainsAnyTag` fails with an empty array.

## Anti-patterns
- Searching only once in `OnBeginSimulation` and silently stopping the feature on failure.
- Calling an `@editable` device from `OnBeginSimulation` (or from a round subscription started there) (it fails before initialization; use a round subscription started in `OnSimulate`).
- Using "the build passed" as evidence that placement and settings are correct.
- Not checking the reference targets after duplicating.

## Changes in v43
- The release notes say that "putting a device into an optional-typed `@editable` crashes", "`@editable` is shared between instances of a prefab" and "pasting a device shares the reference" were fixed in v43. The tag approach itself is still useful for waiting on initialization, so it stays.

## Related
- [Separating debug features and pre-publish safeguards](DebugFeaturesAndPublishSafety.md)
- [Classic device and class designer settings](ClassicDeviceSettingsAndOverride.md)
- [API migration when updating UEFN versions](ApiVersionMigration.md)
