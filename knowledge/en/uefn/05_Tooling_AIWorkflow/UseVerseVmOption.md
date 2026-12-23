# Switching "Use Verse VM" and checking which VM ran

> Summary: from the three-dot menu right of "Launch Session" → "Session Options" → "Use Verse VM", switch the Verse runtime of play sessions between VerseVM and BPVM. It applies from the next session. Always record which VM a live-session result came from.
> Applies to: UEFN v44.00 | Confidence: Verified (switching and detection; editor log and execution time agreed)

## Problem / Background
- Without recording which VM ran, performance and behaviour results cannot be reproduced.

## Solution

### 1. Switching
1. End the session.
2. Press the three-dot icon right of "Launch Session" in the toolbar.
3. Toggle "Use Verse VM" under "Session Options".
4. Start a session.

### 2. Checking which VM ran
| Where to look | VerseVM | BPVM |
|---|---|---|
| Allocation request line in the editor log (`ObtainTicket - Sending`) | contains `player.option.newVerseVm=true` | does not |
| `EditorPerProjectUserSettings.ini` | `bUseNewVerseVm=True` | not checked |
| `profile` of one empty loop iteration | 196 ns | 440 ns |

- That log line also contains credentials, so do not paste it as is.
- Times depend on the measuring machine; look at the difference, not absolute values.

### 3. Pitfalls
- The setting persists in the editor. Forgetting it was on records VerseVM results as BPVM.
- Right after switching, session start failed repeatedly with `match.session_unavailable.402` once. It started with the same setting after a while (not necessarily caused by the setting).
- Verse Debugger (alpha) works only with this setting on (official, v44.00 release notes).
- Turn it on before Verse Insights if the item exists (official, [PerformanceMemoryAndProfiling](PerformanceMemoryAndProfiling.md)).

### 4. v44.10 changes (from the release notes; not checked in a live session)
- The timing profiler shows CPU captures when connected to a Verse VM server.
- A bug where Verse Insights did not track native calls correctly and showed wrong sizes was fixed. Sizes from Verse Insights captured up to v44.00 may be inaccurate.

## Anti-patterns
- Comparing performance measurements without stating the VM.

## Related
- [PerformanceMemoryAndProfiling](PerformanceMemoryAndProfiling.md)
- Official documentation: [Verse Insights in UEFN](https://dev.epicgames.com/documentation/fortnite/verse-insights-in-uefn)
