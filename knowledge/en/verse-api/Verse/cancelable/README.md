# cancelable

> Summary: Implemented by classes that allow users to cancel an operation. For example, calling `subscribable.Subscribe` with a callback returns a `cancelable` object. Calling `Cancel` on the return object unsubscribes the callback.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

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
- v44.00: `Cancel the cancelable of Subscribe twice and then Signal` → `doubleCancel count=0`

## Specification
- A custom `Cancel` is executed every time it is called (called twice, `N=2`). Whether to ignore duplicates is decided by the implementation. Event subscription (`event_subscription`) is harmless from the second time on (calling `Cancel` twice causes no error; UEFN, in the editor).
