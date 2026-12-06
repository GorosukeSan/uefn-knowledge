# Making a separate version from an existing island

> Summary: The procedure for making an independent separate project version, for example a trial or demo version, from an island that is published (or in development), and the places where validation tends to fail.
> Applies to: UEFN v43.00 | Confidence: Unverified

## Problem / Background
- You want to publish it independently of the original island, but if you change the code a lot, managing the diff against the original becomes hard.
- Opening the separate version in a newer editor version requires migrating API paths.
- Unused test levels that were no problem in the original fail the validation at session start.

## Solution

### 1. Duplicate without changing code, and assign a new ID and Verse path
- Duplicate it as a separate project and change the plugin name (the Verse root path) to the project ID. Rename the localization folder to match.
- The Verse logic changes can be kept at zero and the diff was limited to the API-path migration (→ [ApiVersionMigration](ApiVersionMigration.md)). The diff against the original stays readable.
- Set the `"VerseAPI"` version and `UGCLocalizationTargetName` in the `.uplugin`. Raise `requiredRedirectorStartingVersion` in the `.uefnproject` to the newer version.

### 2. Remove only "unused asset folders" and "empty folders"
- Keep the code, and delete the asset folders the separate version does not use and empty directories.

### 3. Pass validation before releasing
- Delete unused test levels, or re-save actors with broken references so the references become null (→ [SessionValidationErrors](SessionValidationErrors.md)).
- Line endings can change (CRLF to LF), so take the diff against the original while ignoring line-ending differences.

## Anti-patterns
- Branching and directly rewriting the original's code for the separate version.
- Running validation with test levels left in place and stopping on a reference error with an unknown cause.

## Related
- [ApiVersionMigration](ApiVersionMigration.md)
- [SessionValidationErrors](SessionValidationErrors.md)
