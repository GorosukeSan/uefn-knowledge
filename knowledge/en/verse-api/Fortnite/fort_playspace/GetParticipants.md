# fort_playspace.GetParticipants

> Summary: Get all `agent`s that are participating in the current `fort_playspace` experience. Participants might be human players (of `player` type) or AI-controlled characters (of `agent` type) that are registered and affecting the participant's count.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Playspaces`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Get all `agent`s that are participating in the current `fort_playspace` experience. Participants might be human players (of `player` type) or AI-controlled characters (of `agent` type) that are registered and affecting the participant's count.
GetParticipants<public>()<transacts>:[]agent
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
