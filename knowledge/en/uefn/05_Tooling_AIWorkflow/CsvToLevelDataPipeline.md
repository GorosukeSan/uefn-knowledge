# Spreadsheet (CSV) → JSON → level pipeline

> Summary: How to build a settings pipeline in which a CSV edited by hand is validated, turned into JSON, written into components through MCP, and interpreted by Verse. Use it when feeding numeric balance or many setting values in with AI or scripts.
> Applies to: UEFN v43.00

## Problem / Background
- Entering many setting values into @editable fields one by one is laborious even through MCP, and arrays of Verse classes cannot be written through MCP ([MCP write support per @editable type](McpEditableTypeMatrix.md)).
- If validation is loose, out-of-range values and duplicate IDs get into the level, and a failure halfway leaves a half-finished state.
- The CSV and the level values drift apart because they can be changed directly in the editor.

## Solution

### 1. Verse side: provide three entry points for numeric settings and one reader
- (a) the @editable of each component itself, (b) the @editable of a settings component on a settings entity, (c) an @editable JSON string built from the CSV.
- If the reference to the settings entity is empty, use the component's own value; if it is set, use that value. Unify readers so they always go through `GetXxx()`.

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Attach to the settings entity. Holds values fed in from the CSV
settings_component<public> := class<final_super>(component):
    @editable
    Speed<public>:float = 1.0

# The consumer of the settings. If SettingsEntity is empty, use its own Speed
settings_user_component<public> := class<final_super>(component):
    @editable
    SettingsEntity<public>:?entity = false

    @editable
    Speed<public>:float = 1.0

    # Readers always call this entry point (from OnSimulate and so on)
    GetSpeed<public>()<transacts>:float =
        if (E := SettingsEntity?, S := E.GetComponent[settings_component]):
            S.Speed
        else:
            Speed
```
(type-checked, v44.00)
- Read JSON with the standard `/UnrealEngine.com/JSON`. As of v43.00 there is no accessor for booleans, so use 0/1 numbers. Write a reader that accepts int and float interchangeably. Clamp out-of-range values to Minimum.
- Asset references cannot be written in JSON → look up the matching component on a child entity from the key name.
- It is hard to log directly inside `<transacts>` while loading, so collect messages in a report and Print them together at the end. When a reference exists but cannot be fetched, log it instead of silently falling back to the default.

### 2. Two stages: prepare (validation only) → execute
1. **prepare**: only read and check, write nothing. Show on screen the difference between the changes and the current values in UEFN. Also provide `--dry-run`.
2. **execute**: write after confirmation.

### 3. Strict validation (write nothing if there is even one problem)
- Columns, types, ranges (ranges use the same values as `MinValue`/`MaxValue` on the Verse side and the digest's `@editable_number`), integers, duplicate IDs, unknown keys, existence and class of referenced assets.
- Stop on Verse name collisions (names that become the same after normalization, such as `BigBoss` and `Big_Boss`), target entities that number 0 or 2 or more, and CSV files that are not UTF-8.
- Collect every error and output "cause and fix".
- Do not put check columns (for example columns starting with `Info:`) into the JSON.
- Read allowed values from the Verse source (such as enum definitions) wherever possible, and do not keep them as duplicated constants in Python. If Verse changes, the validation follows.

### 4. Writing
- Write only the items that change. After each write, read back plus a delayed re-read ([Verifying MCP writes](McpWriteVerification.md)).
- On a failure halfway, put the writes made so far back to their original values in reverse order and delete the half-built entities / actors. Deletion cannot be undone, so run it last and tell the user how far Ctrl+Z can bring things back.
- Confirm idempotence: the second run reports "no changes".
- List values MCP cannot write as an "editor work list", and confirm on the next run that they are satisfied.

### 5. Handling drift
- Before applying, "rebuild the CSV from the level's JSON and confirm it matches". Prepare a separate script that exports current values.
- For items on the level side that are not in the sheet, let the user choose "delete / keep and reflect into the CSV / revert". Also provide a mode that rewrites only the needed items so that values changed in the editor are not overwritten.

### 6. Excel-compatible character encoding
- Try `utf-8-sig` then `cp932` when reading. Write new files as UTF-8 with BOM. When appending, keep that CSV's column order and encoding.

```python
def read_csv_text(path):
    for enc in ("utf-8-sig", "cp932"):
        try:
            with open(path, encoding=enc) as f:
                return f.read()
        except UnicodeDecodeError:
            pass
    raise ValueError("not UTF-8 / Shift_JIS")
```

### 7. A form to adopt from the initial design (make the prefab the source of truth for the columns)
This is the form for running on CSV from the start rather than retrofitting. The full round below was run in the v43.00 editor.
- **One row = one prefab instance.** Match instances to rows by entity name (for example `CSV_<Id>`).
- **Generate column names automatically from the prefab structure**: `<child entity name>/<component class>.<field>` (`.` for the root). Types are also read from the prefab with `ListComponentProperties`, so the Python side does not hold a duplicate schema. Rebuild the template when the prefab changes.
- **Show only your own components in the sheet** (judged by the module prefix). Including engine and Fortnite components makes over 20 columns from mesh rendering settings alone.
- **An empty cell = leave the prefab default** (do not write). `Info:` columns are not applied.
- Limit values to types MCP can write (numbers, bool, strings, enum) ([MCP write support per @editable type](McpEditableTypeMatrix.md)). Asset references, messages and arrays are looked up from a key column.
- Express the unit of data as a child entity (for example one ability = one child entity). The child entity name becomes a column name, so treat renaming as a "column name migration".
- A full round check: template → validation (report duplicate Ids, type mismatches and columns missing from the prefab together, write nothing) → apply and read back → second run has 0 changes → write back from the level to CSV and match.
- Decide first: the prefix of your own components, naming of child entities, which types go into the CSV, and how to handle row deletion (an instance that disappeared from the CSV).

## Anti-patterns
- Skipping only the problem rows and writing the rest.
- Keeping the range check with values separate from Verse.
- Not reading back after writing, and having no rollback.
- Overwriting everything from the CSV without looking at the level's current values.

## Related
- [MCP write support per @editable type](McpEditableTypeMatrix.md)
- [Verifying MCP writes](McpWriteVerification.md)
- [Designing @editable fields that MCP can set](McpFriendlyEditableDesign.md)
