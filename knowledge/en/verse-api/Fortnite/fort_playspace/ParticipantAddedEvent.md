# fort_playspace.ParticipantAddedEvent

> Summary: Signaled when a participant `agent` joins the `fort_playspace`. Returns a subscribable with a payload of the`agent` that entered the `fort_playspace`.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Playspaces`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Signaled when a participant `agent` joins the `fort_playspace`. Returns a subscribable with a payload of the`agent` that entered the `fort_playspace`.
ParticipantAddedEvent<public>():listenable(agent)
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
