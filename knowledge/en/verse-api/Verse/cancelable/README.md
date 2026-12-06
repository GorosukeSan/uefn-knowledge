# cancelable

> Summary: Implemented by classes that allow users to cancel an operation. For example, calling `subscribable.Subscribe` with a callback returns a `cancelable` object. Calling `Cancel` on the return object unsubscribes the callback.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Implemented by classes that allow users to cancel an operation. For example, calling `subscribable.Subscribe` with a callback returns a `cancelable` object. Calling `Cancel` on the return object unsubscribes the callback.
cancelable<native><public> := interface:
```

## Functions
| Function | Description (digest) |
| --- | --- |
| [Cancel](Cancel.md) | Prevents any current or future work from completing. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Cancel the cancelable of Subscribe twice and then Signal` → `doubleCancel count=0`
