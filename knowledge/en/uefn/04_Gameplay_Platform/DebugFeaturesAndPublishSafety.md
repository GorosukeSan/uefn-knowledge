# Separating debug features and pre-publish safeguards

> Summary: How to disable debug displays and debug UI in production (`session_environment`, disabled by default, where to put them), access control for hidden features left in production, and principles for deleting and tidying before publishing. Also a procedure to sweep every placed value for leftover test values and forgotten references before publishing.
> Applies to: UEFN v43.00 | Confidence: Based on official declarations (digest). Behaviour of the detection in a live session is Unverified. Section 6 is Partially verified (v43.10)

## Problem / Background
- Debug features and visualizations of detection volumes get left on before publishing.
- Neither "put it in a test folder" nor "disable it in code" guarantees it is excluded from the published package.
- If debug assets are referenced by class from placed assets, moving the files breaks the references.

## Solution

### 1. Separate with session_environment
- `GetSession().Environment()` is Edit (started from UEFN) / Private (playtest) / Live (published).
- Show volume visualization only in Edit, and keep the detection itself (Queryable). For a volume that should be an exception, let a higher-level component specify "show in all sessions" (a design that does not depend on call order).
- Enable debug features only when the environment is not `session_environment.Live`.

(type-checked, v44.00)

```verse
using { /Verse.org/Simulation }
using { /Fortnite.com/Devices }

debug_gate_device := class(creative_device):

    @editable
    DebugEnabled : logic = false

    # Succeeds only in an Edit session (started from UEFN)
    IsEditSession()<transacts><decides>:void =
        GetSession().Environment() = session_environment.Edit

    # Succeeds only outside Live (published) and when the enable flag is set
    CanUseDebug()<transacts><decides>:void =
        DebugEnabled = true
        GetSession().Environment() <> session_environment.Live

    OnBegin<override>()<suspends>:void =
        if (IsEditSession[]):
            Print("Show the detection volume visualization")
        if (CanUseDebug[]):
            Print("Enable the debug UI")
```
- The API is from the digest declaration: `(Session:session).Environment()<transacts>:session_environment`. In the digest comments, Edit = a session started from UEFN, Private = a playtest and similar, Live = the published experience. How Private / Live are actually detected in a live session is Unverified.

### 2. Triple defense
- Put debug components / UI in a test folder, make the enable flag such as `DebugEnabled` default to false, and do not enable them in Live.
- Even so, check separately that nothing slips into the published package. Do not put regular-feature Verse in places outside the scope of your code-convention checks.
- Besides being disabled by default, **never update anything for players who do not have the debug UI open**. If a list is "cleared and rewritten" every second for every player, several hundred `SetText` / `SetVisibility` calls per second per player run for everyone, and building the rows is O(N) × N players = O(N²) (an estimate from reading the code; Unverified). Write only to people who have it open, and only the rows that changed.
- Do not hard-code debug passcodes or passphrases in source (do not carry them into a library or island you publish).

### 3. Route the debug UI through the normal progression path
- Mass-produce it with Verse UI (canvas / button / text_block) instead of Widget Blueprints, and generate the list automatically from components on child entities (no array registration). Make it stay open when pressed so it can be used repeatedly.
- Make things like "skip round" also go through the normal end path (survivors 0 → end) so the progression is the same as in production.

### 4. Access control when leaving hidden features in production
- There are examples that restrict them with an allow list of your own stable IDs + a passcode + a permanent lock after a number of failures. Beware that hard-coding the passcode in source leaks it in a shared repository.

### 5. Prefer "hide / move" over deleting; if you delete, check references and back up
- Move placed objects of unknown purpose instead of deleting them, hide old assets, and turn sections of a sequence OFF without deleting keys.
- When deleting, find what references the target and back up the external actor's file, related `.uasset` files and a list of setting values first (there was a case where a test actor referenced by a trigger was deleted).
- For an actor removed during the game, set collision to `NoCollision` as well as `bHidden`. The eye icon in the editor is a temporary state that is not saved.

### 6. Before publishing or check-in, sweep every placed value for "leftover test values" and "forgotten references" (Partially verified (v43.10))
- A value typed by hand for testing (for example, a count raised to a large number) got mixed into an unrelated check-in and went into production. Read all numeric fields of placed Verse components via MCP and compare them with the defaults in code (many differences appeared, but only one of them was a leftover test value; the rest were intended settings). Trace where it came from using the version-control file history and by retrieving the old version.
- In the same way, list every reference field (devices, entities, assets, prefabs, arrays) that is empty and match it against the "unset" entries in the session-start log. Decide from the code whether empty is by design or truly forgotten (in this case two sound references were truly forgotten). For values with no specification for production, ask a person.
- Pre-check-in items: leftover work files and conflict markers, unsaved packages, entities that serve as MCP entry points and change only at runtime, and whether the change history contains personal paths, personal names or work-script names.
- Change test values outside the level (a debug settings entity or live editing via MCP), not in placed values.

## Anti-patterns
- Killing debug features in production merely by commenting them out.
- Deleting placed objects of unknown purpose on the spot.

## Related
- [DeviceReferenceAndLookup](DeviceReferenceAndLookup.md)
- [IslandAndProjectSettings](IslandAndProjectSettings.md)
