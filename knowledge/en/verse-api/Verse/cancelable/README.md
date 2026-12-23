# cancelable

> Summary: Implemented by classes that allow users to cancel an operation. For example, calling `subscribable.Subscribe` with a callback returns a `cancelable` object. Calling `Cancel` on the return object unsubscribes the callback.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Implemented by classes that allow users to cancel an operation. For example, calling `subscribable.Subscribe` with a callback returns a `cancelable` object. Calling `Cancel` on the return object unsubscribes the callback.
cancelable<native><public> := interface:
    # Prevents any current or future work from completing.
    Cancel<native_callable><public>()<transacts>:void
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Cancel](Cancel.md) | Prevents any current or future work from completing. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Cancel the cancelable of Subscribe twice and then Signal` → `doubleCancel count=0`

## Specification
- A custom `Cancel` is executed every time it is called (called twice, `N=2`). Whether to ignore duplicates is decided by the implementation. Event subscription (`event_subscription`) is harmless from the second time on (calling `Cancel` twice causes no error; UEFN, in the editor).
