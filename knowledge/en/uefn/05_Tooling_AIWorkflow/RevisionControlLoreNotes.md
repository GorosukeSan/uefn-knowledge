# Revision control (Lore) and cautions for AI work

> Summary: How checkouts, locks, sync and conflicts in UEFN's revision control (Lore) affect AI / MCP work, and what to do about it. Covers why `.uplugin` / `.uefnproject` stay checked out (account differences in the Verse path) and submitting from the CLI, using Git alongside, why a clone grabs an old `main` (the personal branch created by UEFN's auto-backup) and merging into `main`, and how to restore a past point after auto-backup. Use it when having an AI make changes in a team project.
> Applies to: UEFN v43.12 | Confidence: Partially verified (each section carries its own marker; device and CLI observations; section 20 is from the official documentation only)

## Problem / Background
- If you write through MCP to a package someone else has checked out, the editor reverts the write a little later (`Undo Set Property`) and stops at a dialog. MCP as a whole does not respond meanwhile.
- If you save locally after a failed checkout, your changes are lost when sync resolves the conflict.
- Saving right after sync and before building can strip all Verse components from entities ([VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)).
- MCP's destructive tools have no Undo guarantee.

## Solution

### 1. Before changing
- Check in (or move out of the project) before running change scripts or destructive MCP tools.
- Check the target's lock (`lore lock query`). Do not write if someone else holds it. Note that adding a child entity rewrites the parent entity's package.
  - Where the CLI is (partially verified, v43.00): `FortniteGame\Binaries\Win64\lore.exe` under the Fortnite install folder (not on PATH). In the project folder you can use `lore status` / `lore lock query`. `lock query` returns lines of the form `<relative path> by <user ID> on branch <ID>`, and your own ID is `identity` in `.lore/config.toml`. Entities are locked per package at `Content/<Proj>/<entity name>.uasset`, and devices at `Content/__ExternalActors__/...`. Verse and md files are also lockable.
  - Local files can still be written while locked (Verse, md). Those changes conflict at check-in, so to fix a locked Verse file, leave the change in a Todo and hand it to the lock holder.
- Before touching UMG and the like through MCP, confirm `is_dirty=false` and move the `.uasset` to a folder outside revision control.

### 2. While changing
- Detect checkout reverts by reading back immediately plus reading again after 1.5-2 seconds ([McpWriteVerification](McpWriteVerification.md)).
- If the log says "cannot check out", do not save; tell a human.

### 3. After sync
- Build Verse and save only after it succeeds.
- If conflict resolution deleted your changes, reapply the same changes to the latest version and check in the version containing both right away.

### 4. Ignore settings
- Exclude `Intermediate`, `Saved` and working images under Content (png and so on) in `.loreignore`.

### 5. Using history for review
- `lore file history` / `lore diff --source --target -U 0` can extract humans' changes.

### 6. Changes in v43
- Unverified (may have changed after v43): v43.00 added diff display for .verse / .uefnproject in VS Code and auto-backup to Lore, and the VS Code extension was renamed `Lore.visx`. Check whether this overlaps with your own diff display and backup procedures, and whether any settings reference the extension name.

### 7. `.uplugin` / `.uefnproject` always stay checked out and come back right after reverting (partially verified, v43.00)
- The cause is not the number of builds but **a difference in accounts in the Verse path**. If `bSuppressAutomaticVersePathAssignment` in `.uefnproject` is `false`, every time UEFN opens the project it rewrites `VersePath` in `.uplugin` and `projectVersePath` in `.uefnproject` to the Verse path of the signed-in account. When environments with different accounts open it alternately, the depot and the local copy keep differing by one line, and it returns when reopened even after reverting.
- Isolation: look at the difference from the depot with `lore diff <file>`. If it is only the one line of `VersePath` / `projectVersePath`, this is the pattern.
- Fix: decide whose Verse path is canonical (it affects publishing and digest paths, so the account of whoever operates it), set `bSuppressAutomaticVersePathAssignment` in `.uefnproject` to `true` in that environment, and submit the 2 files. After that, nothing is rewritten whichever account opens it.
- An account name appearing in the Verse path is by design and unavoidable.
- When you cannot submit from the UEFN window, you can do it with the bundled CLI (UEFN can stay open; first confirm there is no lock with `lore lock status <file>`):
```
lore.exe --repository <project folder> -P status
lore.exe --repository <project folder> -P diff <file>
lore.exe --repository <project folder> -P stage <file> ...
lore.exe --repository <project folder> -P commit "<message>"
lore.exe --repository <project folder> -P push
```
  `-P` disables the pager. `stage` -> `commit` is local (`Local branch is ahead of remote`), and `push` sends it to the remote. You can check with `--dry-run`. `reset <file>` returns it to the depot's content.

### 8. Using Git alongside
- When you keep Lore as the source of truth and also keep Git for distribution and backup, make `.gitignore` the same exclusions as `.loreignore` plus `.lore/`. In `.gitattributes`, set `*.uasset` `*.umap` `*.png` to `binary`, and `.uplugin` `.uefnproject` `.verse` `.md` to `text eol=lf` (UEFN writes LF. UEFN may later rewrite to CRLF, but Git does not treat that as a difference). Official docs (https://dev.epicgames.com/documentation/fortnite/lore-version-control-best-practices-in-unreal-editor-for-fortnite): "Do not enable multiple version control methods outside of Lore", that is, the page says not to enable several version control methods other than Lore (the page does not mention Git).
- Keep Git's `core.autocrlf` off and confirm with `git ls-files --eol` that the index has no CRLF. When writing text from Python use `newline=''`.
- `Content/Collections` and `Content/Developers` are empty folders so they are not in Git (normal).

### 9. A new clone has old code (UEFN's auto-backup is stacked on a personal branch) (partially verified, v43.00)
- Symptom: cloning into another folder gives a flood of Verse build errors. Looking inside, it calls APIs from several versions ago (such as function names removed in the previous version), and `compatibilityVersion` in `.uefnproject` is old too. `Rollback failed / unavailable` may appear at the end of the UEFN log.
- Cause: UEFN commits and pushes working files as an "auto-backup" to **a personal branch named `<parent branch name>-<32-digit hash>`** (`Category: personal`, `Parent: main at <hash>` in `lore branch info`). Normal check-ins from UEFN's revision-control window are also stacked on this branch, and **`main` stays at the branch point**. Cloning defaults to `main`, so you get the contents of the old branch point.
- Isolation (read-only):
```
lore.exe --repository <clone> -P branch list              # is there a main-<hash> under Remote branches?
lore.exe --repository <clone> -P branch info <main-hash>  # Category / Parent / Created
lore.exe --repository <clone> -P status                   # current branch and revision
```
- Fix (bring the clone up to date): close UEFN, then `sync --reset <main-hash>@LATEST`. `--reset` discards locally changed files (such as an old `.uplugin` / `.uefnproject`) to match. Sync switches to that branch, so the branch shown by `status` changes afterwards.
- Making it the official `main`: if `main` has not moved from the branch point, it merges with no conflicts.
- Look at the difference before merging (read-only; partially verified, v43.00): `branch diff <target> [--source <source>]` shows "what the latest of source changed from the common ancestor that target does not have". Omitting source means the current branch. To see what would come in from personal -> `main`, do the following while on `main`.
```
lore.exe --repository <clone> -P --remote branch diff main --source <main-hash>
```
  If it says `Found 0 changes` and the `base` and `source` revisions are the same, that branch is already merged (it is fine to archive). `Found N conflicts` are files that also changed on the `main` side (such as an auto-backup that contains only an old `.uefnproject`).
```
lore.exe --repository <clone> -P branch switch main
lore.exe --repository <clone> -P branch merge <main-hash>
lore.exe --repository <clone> -P push
```
  After that, work and check in on `main`. Remove a personal branch that has done its job from the list with `branch archive <main-hash>` (history stays). Whether UEFN's window has an equivalent "merge into main" is Unverified (v43.12).
- Notes:
  - sync / merge swap the working tree, so **close UEFN first**. If it is open, the editor that is reading the old state creates **another new personal branch** by auto-backup (a `[Auto-backup] 2 changes` revision that contains only the old `.uplugin` / `.uefnproject`). If one gets made, check its contents with `revision info <branch>@LATEST` and archive it.
  - Even if `status` right after sync says "Local branch is behind remote", if the revision number and differences match, it is only that the local branch record has not caught up. It goes away when opened in UEFN or at the next sync.
  - After reopening, **confirm the build passes before saving** (this avoids writing out entities matched to old code; [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)).

### 10. Check locks and uncommitted changes before editing documents and scripts too (partially verified, v43.00)
- md and py files are also lockable in Lore and can still be written locally. Check before fixing past records, shared lists and rules.
- Usable commands: `lore lock query -P` (list of all locks, `<path> by <holder> on branch <ID>`) and `lore status --scan <path>` (your uncommitted changes, `M <path>`). **`lore lock query --path <path>` gave "unsupported lock query combination" on v43.00, and `lore lock status <path>` printed nothing.**
- Combine the two into a read-only script that returns one line per file: `LOCKED <path> by <holder>` / `DIRTY` / `CLEAN` / `MISSING`. Exit code 1 if there is any `LOCKED`. Edit only on `CLEAN`; on `DIRTY` you may proceed if it is the continuation of your own work. On `LOCKED`, write it in the record under "waiting for lock".
- Lock holders change from day to day. Rebuild the work plan from **that day's** `lore lock query -P`.

### 11. What sync rolls back is not only Verse (Partially verified)
- In one case after conflict resolution only a script and part of the data files returned to the previous day's version, while Verse, documents and records remained. The only way to find what reverted was to grep the "changed files" list in the record one by one.
- Countermeasure: write the list of changed files and "how to check (grep strings)" in the record, and cross-check that list mechanically after sync and conflict resolution. For recovery, confirm `CLEAN` and re-enter the same content; for a conversion script, confirm the output matches what it was before.

### 12. Returning to a past point (the "Revert" after auto-backup) (partially verified, v43.00)
- Auto-backup commits and pushes every few minutes, so `lore status` often says "No tracked changes". UEFN's "revert changes" and per-file `reset <file>` (return to the current revision) **do not undo changes that are already committed**. Write back the contents of a past revision.
- Choosing the point: `history --oneline <count>` (number and message), `history <count>` (times in UTC), `revision info <branch>@<number> --delta` (files changed in that revision), `revision diff <branch>@<number>` (A/M/D from that point to now; directory lines are mixed in).
- There are 3 ways to restore. What was actually tried was a local branch of a throwaway clone (no push):
  | Method | Command | Result |
  |---|---|---|
  | To past contents per file (recommended) | `reset <path> ... --revision <branch>@<number>` | Changed files get their contents back, files added afterwards disappear, deleted ones return. It is only a local change, so check it and then `stage` -> `commit` -> `push` (or leave it to auto-backup). To abort, `reset <path>` |
  | Undo only a specific revision | `revision revert <branch>@<number> [--no-commit] [--message <m>]` | Automatically creates an undo commit (local). With `--no-commit` it stops at stage. Abort with `revision revert abort` |
  | Make that point the latest as a whole | `sync <branch>@<number>` -> `revision restore "<message>"` | It reads the remote head, so it fails for a branch not on the remote. The effect on the remote was not checked, so unverified |
- Notes (measured):
  - Even with `--repository`, **relative paths are interpreted relative to the current working directory**. Passing a relative path from outside the project gives "No files reset" and does nothing (no error). Run it in the project or pass absolute paths.
  - `reset <directory> --revision` with a directory does not restore files ("Reset 24 directories, 0 files"). List the files (`--targets <file list>` also works).
  - Written-back files do not appear in a plain `status`. Check `M` / `A` / `D` with `status --scan <path>`.
  - `stage` sometimes did not pick up a rewrite of the same length. When it does not, mark it with `dirty <path>` and then stage.
  - Restore `.uasset` / `.umap` **after closing UEFN**. If it stays open, the old state held by the editor overwrites them on save or auto-backup. `.verse` can be restored while open, but after restoring, confirm the build passes before saving ([VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md)).
  - With `--offline`, resolving a numbered reference (`<branch>@<number>`) and stage do not work (a clone without the metadata cache).
- A script that bundles list -> check -> write back is fast: "list files with `revision diff`, drop directory lines (parents of other lines), filter by path, show only by default, `reset --revision` with `--apply`, and stop after checking for a UEFN process when `.uasset` / `.umap` are included".

### 13. Which edit checks out which file (Scene Graph entities and prefabs) (Verified (v43.00; edit with MCP, save, then measure by file modification time))
- **Setting to check first: "Save entities as external files"** (a project / level setting). If it stays off, as the table below shows, touching any entity in the level checks out one umap. If on, each top-level entity becomes `Content/<level name>/<entity name>.uasset`, and adding a child, moving it or adding a component rewrites only that top-level file (the umap does not change; deleting a top-level entity also changed the umap and the island settings). In a team project that touches entities, turn it on first and split top-level entities per group.

When the setting is off:

| Edit (saved after MCP) | Files rewritten |
|---|---|
| Create a level entity, add a child, move it, add a component, delete (top level or child, any entity) | `<level>.umap` and the island settings' external actor (`__ExternalActors__/...`) |
| Create a prefab from an entity | the prefab `.uasset` (new), the umap, the island settings |
| Edit the **prefab's contents** -> `ApplyPrefabEdits` | **only the prefab `.uasset`** (the level with instances placed does not change) |
| Move or delete an instance placed in the level | the umap, the island settings |
- With the setting off, all entities placed in the level are inside the level's umap (under `PersistentLevel.LevelEntity`). Splitting into top-level entities does not make separate files.
- When you cannot turn the setting on, or for groups you want to reuse, make each group a prefab and place only instances in the level. Edit the contents inside the prefab (with MCP, edit under `rootEntity` of `PrefabToolset.GetPrefab` with `EntityToolset` and `ApplyPrefabEdits`). Save only that prefab, not everything (editor Python `EditorAssetLibrary.save_asset(<path>, only_if_is_dirty=True)`).
- Bad dependency: every time the umap is saved, the island settings' external actor is rewritten too (it does not show in the dirty list). Touching one level entity locks even the island settings.
- How to measure: with a throwaway entity, repeat "operate -> save -> compare modification times and sizes of files under `Content`" for each operation. Also look at `EditorLoadingAndSavingUtils.get_dirty_content_packages()` / `get_dirty_map_packages()` (a new external package may not appear in the list until saved).
- Unverified: whether editing a prefab dirties the umap when an instance has overrides.

### 14. Extracting a file from an old revision (partially verified, v43.10)
- While the editor is open, `lore reset --revision` does not return. Find the address with `lore file history <file>` and extract with `lore file write --address <addr> --output <path>`.
- To overwrite an open asset, detach the package first ([UefnPythonBasics](UefnPythonBasics.md)). When the latest checked-in version is broken (for example a broken mesh), swap in the old version locally and restore it at the end of the work or by asking the owner.
- How a test value got in can also be traced by comparing file history and old versions (a hand-typed value had gone into the check-in as is).

### 15. When entities gather in one external file, every touch mixes into the check-in (partially verified, v43.10)
- One top-level entity's external file held many entities and components, and touching any of them changed the same file. The causes were test values getting mixed in, and adding a field (even a runtime-only `var`) to a Verse component causing the files of entities that use it to be re-saved.
- Countermeasure: change test values outside the level. Split child entities into separate files. UEFN's "[Auto-backup]" is a commit to a personal branch, not a check-in to main (9).

### 16. Resolving sync conflicts (partially verified, v43.10)
- A conflict leaves `<<<<<<<` markers and `*~base` / `*~mine` / `*~theirs` in the working folder. After fixing, mark it resolved with `lore stage merge <path>` (not plain `stage`). Even when resolved, it stays as Pending merge under "Changes in conflict" in `lore status` until commit, by default. Delete the leftover files by hand, grep the whole Content for 0 markers, and then ask a human to commit.
```
lore status --scan
lore stage merge <resolved paths...>
find Content \( -name "*~base" -o -name "*~mine" -o -name "*~theirs" \) -delete
grep -rl "^<<<<<<< \|^>>>>>>> " Content --include=*.verse --include=*.md
```
- Resolve by kind: (1) For code both sides fixed, keep both intents and catch with the type check whether the other side's new code uses names you renamed. (2) For documents where one side moved and the other appended, take the one with more items as the base and insert the differences at the destination. (3) For generated files (lint results, dependency tables), regenerate them, and take the other side's version only for dated copies that cannot be regenerated.
- If the other side applied changes to the old structure after you changed the structure (a refactor), do not pick hunks mechanically; use your version as the base and re-enter the other side's "intent" in one place at the new location. Non-conflicting parts are already merged by lore, so only the conflicting hunks need porting.

### 17. Release other people's locks only on files you touched this time (partially verified, v43.10)
- Even when you got permission over a checkout error, release with `lore lock release --force` only the files you touched. Do not touch other locks, since they collide with the owner's work.

### 18. Additional notes (partially verified, v43.10-v43.12)
- **Resolving a conflict in Lore's GUI can erase the other side's records.** With resolution on screen, several changelog files became "my side" only and the other side's records disappeared. They were extracted from the merged-in version and written back. After resolving, check for leftover `<<<<<<<` and for the presence of both sides' records. Base conflict handling on "keep both", prioritise the other side's new specification (decision), and re-enter yours to fit its shape.
- **UEFN's Resolve Conflicts screen overwrites .md / .json wholesale with the side you choose** (reproduced). For `.verse`, deleting the conflict markers is automatically recognised as resolved, but for .md / .json (changelogs, lint outputs and so on) you choose left (mine) / right (theirs), and the hand-merged content is overwritten by the chosen side and the other side's records are lost. Set the merged version aside and put it back after resolving on screen (regenerate generated files). Choosing your side for a file the other side deleted brought the file back, and the build broke because its referents were gone. For deletions, choose the other side.
- Mass deletion of comments and markers keeps colliding on the same lines in files others are editing. For such files, leave them in place and do not delete.
- Conflict markers (`<<<<<<< ours` / `>>>>>>> theirs`) left in a file make the build impossible. If there is a version (theirs) where the other side also fixed the callers, take it and your fix can be dropped. Keep a copy of the conflict as a backup (but there was an incident where the backup itself was overwritten by a late-finishing copy and stopped being the original; trust the server history for the original). When designs collide, ask the user and decide, and move the part you added to a separate backup record.
- Do not write to files someone else has locked. Write the changes in the record's "waiting for lock" section. Do not fix files a parallel session is editing; report them.
- For causes that stall a check-in (someone else's checkout, World Partition validation, unregistered files) see [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md). For the incident where an entity arrives with its components entirely gone, see [StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md).
- When a UEFN asset's save destination is read-only because of someone else's lock, MCP's save returns success but the change silently reverts (section 8 of [McpWriteVerification](McpWriteVerification.md)).

### 19. Isolating a crash at startup with "Serial size mismatch" (only on someone else's machine) (Partially verified (v43.00))
- Symptom: a Fatal error in `LinkerLoad.cpp`, `<entity in level>: <class name>_C ...: Serial size mismatch: Got N, Expected N+4`. When reading a prefab instance (including Verse components), the length in the file does not match the length readable with the current definition.
- First check whether the repository side is consistent, on a machine that does not crash: `lore file history` (last change and matching version) and `lore file hash` of the package, prefab and its Verse file. If it is consistent and readable on your machine, the cause is local to the person who crashes (a stale cache of Verse compile results `VerseSnapshot`, a sync that stopped midway, local changes, a different UEFN version).
- A 4-byte difference is typical of "one field". It easily happens when you changed a Verse component's @editable without re-saving the package, or when only one of the two was synced.
- When handing the fix to a person, make it a script: separate diagnosis (version / `lore status` / hash comparison / whether the cache exists) from repair (`lore file reset` only the mismatched files, rename rather than delete the cache), and make a full reset a separate switch with confirmation.

### 20. What the official documentation says about Lore (Official docs)
- **Automatic checkout and automatic revert** (called Auto Revert elsewhere) are on by default in new projects with revision control. A changed asset is checked out automatically, and if that fails the change is undone with a warning. This applies to assets checked out by someone else and to changes to assets that are not synced to the latest. The first time shows a warning dialog, later times a toast. Turning it off increases conflicts.
- Conflicts that appear on sync and commit: Not at Latest (a change to an old version; the only choice is to take the latest and discard your change), a change to an asset that is checked out (revert it individually and retry), and new assets with the same name and path (whoever commits later gets an error; change the name or path).
- Conflicts resolved in the Conflict Resolution tab: changes made offline, changes made with Auto Checkout off without syncing or committing, project files touched from Explorer, and two people editing the same Verse. Choose All Current / All Incoming or pick individually, compare with Reload level to preview, and Resolve Conflict makes a new version. Verse conflicts do not show as thumbnails; resolve them with **Resolve in VS Code** (three-way merge).
- **Branch History** tab (Revision Control > View Branch History): list of revisions, date filtering, number of conflicts. Rewind to Revision goes back to an old revision, and **Restore as Latest** (with a reason) makes it the latest. The revisions in between turn grey but you can return by syncing. Check dependencies before syncing to an old revision (it can roll back changes to other assets).
- Lore keeps history only for UE-format files; source files of other software such as Blender or Photoshop are not covered. The commit dialog can revert items individually, and Keep Files Checked Out keeps the checkout after committing.
- Official best practices: always turn Lore on in new projects. Sync first after opening. Commit often. Do not combine several revision control or backup methods. Do not check out every asset; check out the area you plan to change first. Agree on owners and priorities as a team. To work offline, check out first and sync and commit as soon as you are back.
- How "do not combine" relates to using Git in section 8: avoid a state where it is unclear which is authoritative, and if you use both, make Lore the single source of truth.
- Sources: https://dev.epicgames.com/documentation/fortnite/lore-version-control-in-unreal-editor-for-fortnite / https://dev.epicgames.com/documentation/fortnite/lore-version-control-best-practices-in-unreal-editor-for-fortnite / https://dev.epicgames.com/documentation/fortnite/conflicts-in-lore-version-control-in-unreal-editor-for-fortnite / https://dev.epicgames.com/documentation/fortnite/version-history-and-conflict-resolution-in-unreal-editor-for-fortnite

## Anti-patterns
- Splitting entity editing among people with "Save entities as external files" off (everything goes in the same umap, and one person touching it locks the whole).
- Trying to revert auto-backed-up changes with `reset <file>` or UEFN's "revert" (it only returns to the current revision = after the change. Specify a past number with `--revision`).
- Thinking `.uplugin` / `.uefnproject` "change by themselves" because of the build and repeating reverts (look at the difference and suspect the account difference in the Verse path).
- Reverting a `.uefnproject` that contains experimental feature flags (the Scene Graph experimental feature, custom inventory, Python / Toolsets drop out and Verse cannot build. If you revert, restore the settings and then build).
- Bulk-writing through MCP without checking locks.
- Starting to "fix" build errors that appeared after cloning as code problems (first suspect the branch and revision you grabbed with `lore branch list` / `status`).
- Running `sync` / `branch merge` with UEFN open (auto-backup creates an extra personal branch).
- Ignoring a failed checkout and continuing to save locally.
- Rewriting past records or shared lists without looking at locks and uncommitted changes (md is also under Lore).
- Skipping the lock check because `lore lock query --path` is unavailable (grep the full `-P` list).
- Letting an AI delete files in a project that is not under revision control.

## Related
- [McpWriteVerification](McpWriteVerification.md), [VerseBuildAndSaveSafety](VerseBuildAndSaveSafety.md), [CheckinBlockersAndValidation](CheckinBlockersAndValidation.md), [StrippedVerseComponentsAfterMerge](StrippedVerseComponentsAfterMerge.md)
