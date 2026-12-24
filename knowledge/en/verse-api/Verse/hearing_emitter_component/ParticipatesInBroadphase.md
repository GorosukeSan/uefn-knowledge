# hearing_emitter_component.ParticipatesInBroadphase

> Summary: Returned whether the emitter takes part in the overlap search, up to v43.12.
> Applies to: UEFN v43.12 | Module: `/Verse.org/Perception`

Removed from the digest in v44.00. There is no replacement function.

## What to do if you used it
It could only be called from inside a subclass, and it returned `true` on v43.12.

If you overrode it to return false so that the lasting sound was not found, set `PassiveEmissionEnabled` to false instead. One-shot sounds from `Emit` are delivered even then.

A leftover override gives an error saying the parent function was not found. You can delete that line.

## Declaration up to v43.12
```verse
ParticipatesInBroadphase<protected>()<transacts>:logic = external {}
```

## Related
- [hearing_emitter_component](README.md)
