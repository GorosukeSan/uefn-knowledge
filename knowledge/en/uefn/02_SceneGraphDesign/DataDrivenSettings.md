# Data-driven settings (settings entity / JSON string / milestone table)

> Summary: Accept numeric settings through three entry points, "each component's @editable", "a shared settings entity" and "a JSON-string @editable (generated from CSV)", and let the reading side switch through one lookup function. For long tables such as difficulty, define only the milestones and interpolate.
> Applies to: UEFN v43.12 | Confidence: Unverified (a design pattern; API names were checked against the declarations in the v43.00 digest; for steps 5 and 6, see the mark on each step)

## Problem / Background
- The @editable of a child component cannot be rewritten in bulk from outside.
- Typing values for something like 99 rounds by hand makes tuning impossible.
- Asset references cannot be written in JSON.

## Solution

### 1. Three entry points for settings, and one way to read them
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# A shared settings component (our own), attached to the settings entity
settings_component<public> := class<final_super>(component):
    @editable
    SpawnInterval<public>:float = 1.0

spawn_timing_component<public> := class<final_super>(component):
    @editable
    SettingsEntity:?entity = false

    @editable
    SpawnInterval:float = 2.0

    GetSettings()<decides><transacts>:settings_component =
        SettingsEntity?.GetComponent[settings_component]

    GetSpawnInterval():float =
        if (S := GetSettings[]) then S.SpawnInterval else SpawnInterval   # switch as a whole

    # Caller: go through the lookup function every time you read
    OnSimulate<override>()<suspends>:void =
        loop:
            Sleep(GetSpawnInterval())
```
(type-checked, v44.00)
- When a reference is set but cannot be resolved, log it rather than failing silently.
- Apply bulk settings by "switching on the reading side".

### 2. A JSON-string @editable
- With the standard `/UnrealEngine.com/JSON`, chain `Parse[]` → `AsObject[]` → `Fields[Key]` → `AsFloat[]` (if that fails, `1.0 * AsInt[]`) in a failure context.
- As of v44.00 (checked in v43.12) there is no boolean getter, so keep logic as 0/1. Out-of-range values are clamped to Minimum.
- `{` and `}` inside a Verse string are interpolation, so escape them as `\{` and `\}`.
- Loading happens inside `<transacts>`, so collect Print output in a report and print it at the end.
- Asset references are looked up through a matching component on a child entity, by key name. If they do not match, do not adopt the setting and run with the child's own setting (Print the reason).
- External tool side: sectioned CSV → type and range check (aligned with the range of `@editable_number`) → JSON → write through MCP. Empty cells are not written, so the Verse / prefab default stays.

### 3. Milestones (keyframes) plus linear interpolation
- Find the milestones (`Points`, each with a RoundNumber) before and after the current one, and `Lerp` the numbers (total, interval, simultaneous count).
- The composition ratio of spawned kinds (weights) is not interpolated; use the nearest milestone ("large ones start mixing in from round 20" is expressed just by adding a milestone).
- Scan without assuming the array is sorted. A milestone whose weights are empty or all 0 is ignored as misplaced.
- Make the lookup function `<decides>` and do not return a meaningless default class.
- Weights are probabilities, so an upper bound cannot be guaranteed. "At most one early on" is handled by taking the kind out of the draw with a per-kind MaxCount.

### 4. Validate settings exhaustively, listing each kind
At initialization, accumulate a `validation_error(Entity, Kind)` for every defect and Print them all. For duplicate IDs, remove both from registration (unrelated valid IDs stay usable), and for malformed IDs also show a candidate ("did you mean "Group.Item"?"). Do not stop processing.

### 5. When a condition can only say "all must hold", split the rules and tie them to the same trigger and the same marker (partially verified: code reading and MCP read-backs)
- When a rule's condition can only be written as AND, you can express OR by splitting it into several rules tied to the same trigger (the source of the event) and the same marker, with the marker suppressing the other rules.
- Verify rule settings (activation condition, source, saved required/disallowed IDs, enabled flag) by reading them back through MCP. When a condition is met for the first time, report a "done" marker and save it, and use the saved ID as a condition to avoid granting twice.
- The way things are counted changes with the period ("first time / later times", "re-entering"), so make a table of periods before designing.

### 6. Fire on "events", not numbers, and keep digits out of names (partially verified: code reading)
- Achievement, analytics and reward rules fire on the event "achieved" and hold no numeric condition. A target value is held by a single `@editable` only (step 5 of [SingleSourceOfTruth](SingleSourceOfTruth.md)).

## Anti-patterns
- Reading only some items from the settings entity and the rest from each component (you cannot tell which one takes effect).
- Keeping range checks separately in Verse and in the external tool.

## Related
- [SingleSourceOfTruth](SingleSourceOfTruth.md)
- [EditableDesign](EditableDesign.md)
- [ChildEntitiesAsData](ChildEntitiesAsData.md)
