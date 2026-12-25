# BPVM and VerseVM (how the two Verse runtimes differ)

> Summary: BPVM is the older runtime and VerseVM the newer one. VerseVM is faster (about 5x in Epic's benchmarks; in live measurements about 2x for an empty loop and about 11x for creating a class), and the Verse debugger (alpha) works only on VerseVM. Some boundary cases such as the range of int differ, so write code that gives the same result on both, and record which VM a result came from.
> Applies to: UEFN v44.00

## Problem / Background
- UEFN can run the same Verse code on either BPVM or VerseVM. Editor sessions can be switched by a setting, and live sessions have been switched on Epic's side.
- Most code behaves the same, but speed and boundary cases differ. If you record a result without saying which VM it was, you cannot later tell why results disagree.

## Solution

### 1. What each is, and which one runs
| | BPVM | VerseVM |
|---|---|---|
| Role | The older runtime | The newer runtime. Epic describes it as easier to add language features to, and about 5x faster in benchmarks |
| Editor session | "Use Verse VM" off | "Use Verse VM" on (switchable from 42.40) |
| Live session | — | Switched to the new VM in a test on 2026-11-20. Temporarily returned to BPVM on 11-23 for a persistent-data problem on some islands, and back to the new VM with the 11-25 server update (no republish needed) |

Where to switch: the three-dot icon to the right of "Launch Session" on the toolbar → session options → "Use Verse VM". It applies from the next session you start, and the setting stays in the editor. You can also tell which one ran from `profile` of one pass of an empty loop (about 196 ns on VerseVM, 440 ns on BPVM).

### 2. Differences
| Item | BPVM | VerseVM |
|---|---|---|
| Speed (`profile` in a v44.00 live session; → [Processing time by way of writing in Verse](VersePerformancePatterns.md)) | Empty loop 440 ns, creating a class 9,707 ns, `spawn` 11,191 ns, string comparison 7,080 ns | 196 ns, 881 ns, 1,417 ns, 507 ns |
| Range of int (→ [Pitfalls in comparison, numbers and strings](EqualityAndNumericPitfalls.md)) | 64-bit; overflow is a runtime error | Arbitrary precision |
| Function-scope `defer` in an arm cancelled by race | Does not run if stopped while waiting in a `race`, `sync` or `rush` written in the same function (v44.10). Otherwise runs | Runs. Order is winning arm → losing arm (last written first) |
| In `race`, starting the later expressions when an earlier one finishes without suspending (→ [Concurrency rules](ConcurrencyRules.md)) | Not started | Not started |
| The function containing a `branch` ends before the caller's task (v44.10; → section 5 of [Concurrency rules](ConcurrencyRules.md)) | The `branch` work stops when the function ends | It keeps running while the caller's task continues |
| Result of a subscribed function, read right after leaving a `race` whose `Await` arm won through `Signal` (v44.10) | Not called yet | Already called |
| Default `A` of `color_alpha{}` (v44.10) | 0.0 | 1.0 |
| Verse debugger (alpha) | Not available | Available |
| Persistent data (v44.00) | — | Persisting a `void` value became compatible with BPVM, and a bug where adding a new key to a map did not always save was fixed |

### 3. Writing code that gives the same result on both VMs
- Keep ints within the 64-bit range (cap them with `Min`).
- Start work that must outlast the function with `spawn`, not `branch`. Use `branch` for work that only runs alongside the rest of the function, and rely neither on it stopping at the end of the function nor on it continuing.
- Do not write `race`, `sync` or `rush` directly in a function that has a `defer`. Move it into its own function and call that, and the `defer` runs on either VM even when stopped midway. Putting the cleanup after the race is another option (→ [Centralizing cleanup with defer](DeferCleanup.md), [Using race / sync / branch and where they bite](RaceSyncBranch.md)).
- Estimate cost with the BPVM numbers (match the slower one). Do not create classes, `spawn` or compare strings many times every frame.
- Always record the VM with a live-session result (for example "v44.00, VerseVM").

```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Capture handling. Whoever aborts it signals CancelRequested
capture_component<public> := class<final_super>(component):
    CancelRequested<public>:event() = event(){}
    var IsCapturing<private>:logic = false

    OnSimulate<override>()<suspends>:void =
        set IsCapturing = true
        race:
            CancelRequested.Await()
            Capture()
        # Put cleanup outside the race: whichever arm wins, execution comes here
        set IsCapturing = false

    Capture()<suspends>:void =
        Sleep(5.0)
        Print("captured")
```
(type-checked, v44.10)

## Anti-patterns
- Forgetting that "Use Verse VM" is still on and recording the result as a BPVM one.
- Drawing a conclusion about speed from measurements on only one VM.

## Related
- [Processing time by way of writing in Verse](VersePerformancePatterns.md)
- [Pitfalls in comparison, numbers and strings](EqualityAndNumericPitfalls.md)
- [Centralizing cleanup with defer](DeferCleanup.md)
- [Reading, writing and changing the schema of save data](SaveDataPatterns.md)
