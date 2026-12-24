# proxy_listenable

> Summary: A class that wraps an event so that outsiders can only subscribe or await. Create it with `MakeProxyListenable`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
Exposing an `event` as a `listenable` does not change what it is. This class exists to stop the receiver from casting back to the original type. Wrap an event when others use your component and must not `Signal` it. For events used only inside your own project, exposing them as `listenable` is enough.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }

score_component<public> := class<final_super>(component):
    # Only this component can signal
    ScoreChanged<private>:event(int) = event(int){}

    var Score<private>:int = 0

    # Hand out a version that cannot be signaled
    GetScoreChangedEvent<public>()<reads>:listenable(int) =
        MakeProxyListenable(ScoreChanged)

    AddScore<public>(Points:int):void =
        set Score += Points
        ScoreChanged.Signal(Score)
```

Callers use `Subscribe` and `Await` just as on any [listenable](../listenable/README.md). A `Signal` on the original event reaches the wrapped one as is.

## Behavior and notes
- The `cancelable` returned by `Subscribe` works as usual, and nothing arrives after `Cancel()` (v44.00).
- Wrapping a wrapped one still delivers each `Signal` once (v44.00).
- It is available to projects uploaded at v43.00 or later.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# A listenable class that proxies to an inner implementation to prevent casting.
proxy_listenable<native><public>(payload:type) := class<internal>(listenable(payload)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/Verse/proxy_listenable:)Verse_proxy_listenable_Variance_Inherited<private>():tuple(payload, payload, payload) = external {}

    (/Verse.org/Verse/proxy_listenable:)Verse_proxy_listenable_Variance<private>():tuple(payload, payload) = external {}

    # Subscribe to the underlying listenable with the specified callback.Identical in behavior to subscribing to the underlying listenable directly if it were accessible.
    Subscribe<override>(Callback:type {_(:payload):void})<transacts>:cancelable = external {}

    # Await the signal of the underlying listenable.Identical in behavior to awaiting the underlying listenable directly if it were accessible.
    Await<override>()<suspends>:payload = external {}
```

## Functions
| Function | Description |
| --- | --- |
| `Subscribe` | Same as subscribing to the original event |
| `Await` | Waits for the next `Signal` on the original event and returns its value |

## Related
- [listenable](../listenable/README.md)
- [event](../event/README.md)
