# timeline.End

> Summary: End this timeline by calling End on any `timeline_element_span` that has had `Begin` called on it, but has not been ended yet.An optional reason can be provided, indicating why the timeline has ended.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Timeline`

## Declaration
```verse
# End this timeline by calling End on any `timeline_element_span` that has had `Begin` called on it, but has not been ended yet.An optional reason can be provided, indicating why the timeline has ended.
End<native><final><public>(Reason:?timeline_finish_reason):void
```

## Properties (from the declaration)
- `<final>`: cannot be overridden in a derived class
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
(Unverified)
