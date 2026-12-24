# event.Signal

> Summary: Sends the signal. The value reaches everyone waiting at that moment and every registered function.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

score_component<public> := class<final_super>(component):
    var<private> Score<public>:int = 0
    ScoreChangedSource<private><final>:event(int) = event(int){}
    ScoreChangedEvent<public><final>:listenable(int) = MakeProxyListenable(ScoreChangedSource)

    Add<public>(Points:int):void =
        # Change the value first, then announce it
        set Score += Points
        ScoreChangedSource.Signal(Score)
```

`Score` is updated before the `Signal`, so listeners read the new score when they receive it. In the opposite order, some would read the old value.

## Behavior and notes
Waiting tasks resume one at a time in the order they started waiting. Each runs until its next wait before the following one gets its turn. You cannot wake only one of them.

Registered functions have normally all been called before the line after `Signal` runs. Heavy work in a listener therefore delays the sender as well.

It is different on the side that wakes from `Await`: right after waking, the registered functions may not have been called yet. The same applies when you `Signal` from a branch of a `race` and another branch that was waiting for it wins. In sessions that do not use the Verse VM, the functions had not been called right after the `race`, and were called once a little later (v44.10).

Read what those functions change on the line after `Signal`. On the waiting side, use the return value of `Await`.

Avoid calling `Signal` on the same `event` from inside a listener. The signal can go around in circles, and some waiting tasks may miss it.

## Declaration
```verse
# Concurrently resumes the tasks that were suspended by `Await` calls before this call to `Signal`.
# 
# Tasks are resumed in the order they were suspended. Each task will perform as much work as it can until it encounters a blocking call, whereupon it will transfer control to the next suspended task.
Signal<native><override>(Val:t):void
```
