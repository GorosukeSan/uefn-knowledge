# Semantics of event and task (Signal is not queued)

> Summary: A basic `event(t)` is a rendezvous, not a mailbox. A Signal sent when nobody is awaiting is lost. If you wait for a reply, set up the wait before the Signal (spawn runs in place up to its first suspension). A `task(t)` is obtained only through spawn, and Await caches the result; do not Await a task that may be cancelled directly. Refer to this when building notifications with your own events (for Await loops and v43 Subscribe see [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)).
> Applies to: UEFN v43.00 | Confidence: Official docs (the Signal behavior in section 1 is Verified (v43.00); sections 6 and 8 are Unverified and section 7 is Partially verified; each item carries its own marker)

## Problem / Background
- If the order is "Signal, then the other side Awaits", the notification is lost and the waiter waits forever.
- One Signal wakes every waiter that was awaiting up to that point (1 below). It cannot be used to "wake just one".
- A Signal that arrives while an Await loop is processing (before it returns to the next Await) is also lost, because there is no waiter.

## Solution

### 1. Signal is not queued
- A Signal sent when nobody is awaiting is discarded (official docs).
- A Signal that arrives while an Await loop is processing is lost. For notifications that must not be missed, record the state (a variable) before Signal and have the waiter read the state when it wakes (-> "requests that arrive while running are naturally ignored" in step 4 of [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md) relies on this property).
- A task that newly `Await`s during a `Signal` is not woken by that Signal and waits for the next one (declared in the digest).
- From v43, callbacks registered with Subscribe are also called **synchronously** inside `Signal` (from the description of `signalable.Signal` in the digest). Right after `Signal`, the value written by the callback is visible (Verified (v43.00)).
- One Signal resumes **all tasks that Awaited before that Signal**, concurrently, in the order they started waiting. Each task runs until its next wait and then yields to the next (from the description of `event.Signal` in the v43 digest). Verified (v43.00): three tasks awaiting an `event()` all resumed on a single Signal.
  - The Book of Verse says "one Signal wakes one", but it disagrees with the digest, so we do not adopt it (priority of information: digest > official docs).
  - If you want to process one at a time (a work queue), do not use an event; push requests into an array and let a single waiter take them out in order.
- Signalling the same event again from inside a waiter's processing (including coming back via another event) makes the handling of the remaining waiters of the outer Signal hard to predict (Unverified). Avoid designs that loop through chains of Signals.

### 2. When waiting for a reply, set up the wait first (official docs)
The body of a spawn runs **in place** up to its first suspension point (before the caller moves on), so if you write `spawn{Reply.Await()}` first, the wait is already in place before you Signal Request.
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

# Component that builds a request and a reply out of two events
price_query_component<public> := class<final_super>(component):
    RequestEvent<public>:event(int) = event(int){}
    ReplyEvent<public>:event(int) = event(int){}

    OnSimulate<override>()<suspends>:void =
        branch:
            AnswerRequests()       # the replying side. Cancelled when OnSimulate exits
        Price := Ask(3)            # the asking side: the return value is the reply
        Print("Price: {Price}")

    # Set up the wait first, then Signal
    Ask(Count:int)<suspends>:int =
        Pending := spawn{ReplyEvent.Await()}   # spawn runs in place until its first wait
        RequestEvent.Signal(Count)
        Pending.Await()                         # Await on a task returns its result value

    AnswerRequests()<suspends>:void =
        loop:
            Count := RequestEvent.Await()
            ReplyEvent.Signal(Count * 100)
```
(type-checked, v44.00)
- What looked in a real project like "the spawned processing runs later than the caller" was the part after the first wait of the spawned processing (-> step 4 of [SpawnGenerationGuard](SpawnGenerationGuard.md)). The part before the first wait runs synchronously.

### 3. Separate producer and consumer authority by type (official docs)
`event(t)` implements `awaitable(t)` and `signalable(t)` (and, from v43, `listenable(t)`). Passing it as `awaitable(t)` / `listenable(t)` to the consumer and as `signalable(t)` to the producer turns a wrong operation (Signal from the consumer side) into 3506. All of these exist in standard modules, so declaring the same names yourself gives an ambiguity error.
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Concurrency }

counter_component<public> := class<final_super>(component):
    # Not exposed. Narrow the authority by type for each party it is passed to
    ValueChanged<private>:event(int) = event(int){}

    OnSimulate<override>()<suspends>:void =
        branch:
            Listen(ValueChanged)     # the consumer gets it as awaitable(int) (cannot Signal)
        Produce(ValueChanged)        # the producer gets it as signalable(int) (cannot Await)

    Listen(Source:awaitable(int))<suspends>:void =
        loop:
            Value := Source.Await()
            Print("{Value}")

    Produce(Target:signalable(int))<suspends>:void =
        for (Value := 1..3):
            Sleep(1.0)
            Target.Signal(Value)
```
(type-checked, v44.00)
- `awaitable` lives in `/Verse.org/Concurrency`, so that using is required.
To make an event you expose externally impossible to Signal, use `MakeProxyListenable` (v43; -> step 3 of [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)). The proxy's Await / Subscribe receive values at the same timing as the original event (Verified (v43.00)).

### 4. `task(t)` (official docs)
- A `task(t)` can be obtained only through `spawn` (`T:task(int) = spawn{Compute()}`).
- One task can be Awaited from several places, and when it completes they resume in the order they started waiting. Awaiting an already completed task returns the same value immediately, so you may call it any number of times.
- **Do not Await a task that may be cancelled directly.** The Book of Verse says "Awaiting a cancelled task propagates the cancellation to the caller", but because `task.Cancel` cannot be called from user code (below), this form cannot be tried directly in UEFN, so it is Unverified (v43.00). As a precaution, prepare an event that the task Signals on both completion and interruption (Signal inside `defer`) and wait for that with a race.
- Querying the state (Completed / Canceled, etc.) and `task.Cancel()` are `<epic_internal>` and unavailable to users. Calling `task.Cancel` in v43.00 gives 3593 (Build-verified (v43.00)). Manage "has it finished" with your own `var` and `defer`. For a task you want to stop, structure it so that a branch that Awaits and a branch for a stop event race.
- To join several tasks, Await each of them inside sync.
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

job_component<public> := class<final_super>(component):
    # Signal this to stop the work from outside
    StopEvent<public>:event() = event(){}
    # Signalled when the work ends (completed or interrupted)
    WorkerFinished<private>:event() = event(){}

    OnSimulate<override>()<suspends>:void =
        Finished := spawn{WorkerFinished.Await()}   # set up the wait first
        spawn{Worker()}
        Finished.Await()                             # wait on the completion event, not on the worker task
        Print("The work ended")

    Worker()<suspends>:void =
        defer:
            WorkerFinished.Signal()   # defer runs even if cancelled
        race:
            StopEvent.Await()         # stop from outside
            DoWork()

    DoWork()<suspends>:void =
        Sleep(5.0)
```
(type-checked, v44.00)

### 5. Sharing and subscribing to state
- From v43 you can register several handlers with `Subscribe` on `event` itself (-> [CustomEventsAndAwaitLoops](CustomEventsAndAwaitLoops.md)). The Book of Verse's `subscribable_event` is `<epic_internal>` and unusable.
- An event that returns immediately to waiters arriving after it was Signalled once (a sticky type) is not in the v43.00 digest. For now build one yourself with `var Done:logic` + `event`.

### 6. Check that the `Await` side has no "exit path that sends no notification" (Unverified. A shape found by reading code; not confirmed in the editor)
- While one side waits for a completion event, there is a pattern where the UI disappears through respawn, defeat, forced movement and so on, the completion event is never sent, and the waiting side stops forever. For code that waits on an event, review (a) whether a notification is sent on exit paths other than closing (interruption, leaving), and (b) whether there is a timeout.
- Checklist items of the same kind: players who join midway are counted differently so the condition is met early; a flag for testing remains in production.

### 7. When several processes run on the same signal, the order depends on subscription order (Partially verified. The order was determined from log timestamps)
- An entry point that returns "moved" after only "scheduling the move" finishes before the plan is carried out and the plan is dropped, if another subscriber (a stage switch) runs on the same signal. State "once accepted it always completes" as the contract of the entry point (write it in the interface comment). Make the method chosen by the caller (move as is / drop at the destination, etc.) a parameter, and keep the "in progress" state inside the entry point.
- Put a state mark meant to be exclusive (such as "event in progress") in the first call that happens, before entering a wait. If you put it after `Sleep(0.0)`, another flow can slip through the check during that one frame (-> step 8 of [FrameTimingAndSleep](FrameTimingAndSleep.md)).

### 8. When one Signal causes several changes, receive them with `Subscribe` and push them into your own queue (Unverified. A design judged to be able to drop notifications; dropping was not observed in the editor)
- In a place where one process changes many states in succession (attaching and detaching everyone's identifiers on a stage switch, attaching an area identifier and membership in succession, etc.), a reporter that waits one at a time in an `Await` loop may miss the second and later Signals (-> 1).
- Push the differences into a queue with `event.Subscribe` (listenable since v43.00), wake the waiter with your own event and report in order. If you report directly inside the receiver, the decision is made "while the state is being changed".

## Anti-patterns
- Signalling first and only then starting the reply side's Await.
- Building a work queue on the assumption that "one Signal wakes only one" (everyone wakes).
- A design that assumes notifications that arrive while an Await loop is processing (they are missed).
- Directly Awaiting a task that may be cancelled, freezing the waiter along with it.

## Related
- [CustomEventsAndAwaitLoops.md](CustomEventsAndAwaitLoops.md)
- [SpawnGenerationGuard.md](SpawnGenerationGuard.md)
- [FrameTimingAndSleep.md](FrameTimingAndSleep.md)
- [ConcurrencyRules.md](ConcurrencyRules.md)
