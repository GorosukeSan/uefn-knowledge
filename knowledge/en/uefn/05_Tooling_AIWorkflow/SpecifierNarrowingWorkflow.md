# Narrowing specifiers as far as possible (narrow in bulk, let the compiler send back)

> Summary: narrow Verse effect specifiers (`<transacts>` → `<reads>` → `<computes>`) and access specifiers (`<public>` → `<internal>`) in bulk, then revert only where compile errors appear (3512, 3593, 3532, 3502 and others). Includes a table of what to revert and which definitions must not be narrowed.
> Applies to: UEFN v44.10 | Confidence: Partially verified (done once on a project of about 1,000 files)

## Problem / Background
- Over-wide specifiers, such as `<transacts>` on read-only functions or `<public>` definitions only used inside their module, cannot be fixed by hand one at a time. How far you can narrow depends on call relations, so guessing misses.
- A narrow-effect function can be called from wider contexts, so only "inside the narrowed function" and "places using it from outside" break. The compiler's error positions mechanically determine what to revert.

## Solution

### 1. Flow
1. Effects: change every `<transacts>` function whose body has no `set` to `<reads>`. Exclude definitions with `<override>`, `<native>` or `<abstract>` (they must match the parent).
2. Access: in project-specific layers, change `<public>` → `<internal>` for names not appearing outside their module (exclusions in 3).
3. Build → revert at error positions → build, until zero errors. Most revert the first time and it converges in a few rounds.
4. Record before and after for each changed line. The same line may get both effect and access changes, so revert only the specifier.

### 2. Stack effect stages in order
1. Make `<final>` classes without `var` fields `class<computes>` (they can then be built inside `<computes>` / `<reads>`, so the next stage can narrow more).
2. Add `<transacts>` to functions with no effect written, excluding `<suspends>` functions and those calling `spawn` or device operations. They become callable from `if` conditions and `<transacts>` functions.
3. Run `<transacts>` → `<reads>` again.
4. `<reads>` → `<computes>`.
- You cannot write `<converges>` on your own functions.
- When identifying definition lines, do not mistake control lines such as `if(...):` or `for(...):` for function definitions (treat only lines with name, parameters, return type and `=` as definitions). Getting this wrong rewrites huge numbers of lines.

### 3. Do not narrow
- Interfaces implemented or inherited in other modules and non-`<final>` classes (if a child is in another module, making the parent `<internal>` prevents overriding).
- `@editable` fields and types placed in levels or prefabs (placement references break).
- `var X<override>` (it inherits the parent field's access).

### 4. What to revert from an error
| Error | Revert |
|---|---|
| 3512 (calling a function with the 'transacts' effect) | The effect of the function containing the line (the nearest narrowed definition above) |
| 3512 (instantiating a class with the 'transacts' effect) | Same. Just constructing a class with `var` fields requires `<transacts>` |
| 3593 (reference to an inaccessible definition) | That name and the type name before it (making a class `<internal>` also blocks its `<public>` methods from outside) |
| 3593 (cannot override an inaccessible parent definition) | The parent interface / class (the name is not in the error, so do not narrow it in the first place) |
| Effect errors on an override definition line | All definitions narrowed under the same name |
| 3512 (calling a 'no_rollback' function) | The `<transacts>` added to the caller; the callee stays without a specifier |
| 3502 (using a function-type value containing `<transacts>` where a type with named optional parameters is expected; `not yet implemented`; shows up in UEFN BuildAll) | The effect added to the function passed as a value. Match its effect to the receiving type |
| 3532 (functions with the same name must have distinct domains) | An override got a wider effect than the parent (or only the parent was narrowed): revert all narrowed definitions of that name |

- When a line was changed twice, revert in reverse order of the records.
- Mark something "reverted" only when the line was actually rewritten. Marking failed records keeps the same errors and the count stops falling.
- Places narrowed in an earlier stage can get reverted by a later stage. After all stages, run the first stage once more.
- Finally confirm with UEFN BuildAll.

## Anti-patterns
- Making non-`<final>` classes or interfaces inherited in other modules `<internal>`.
- Restoring whole lines to the original version without reading the error (this also reverts other specifier changes).

## Related
- [EffectSpecifiersAndNoRollback](../01_VerseLanguage/EffectSpecifiersAndNoRollback.md), [AccessSpecifiers](../01_VerseLanguage/AccessSpecifiers.md), [PublishCompatibilityRules](../01_VerseLanguage/PublishCompatibilityRules.md) (after publishing you can only narrow)
