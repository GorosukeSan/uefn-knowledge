# Conversations.ClearConversationTarget

> Summary: Unbind player from prompting personas
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Unbind player from prompting personas
(Player:player).ClearConversationTarget<native><public>()<transacts>:void
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)
- Extension function: call `X.ClearConversationTarget(...)` on a value of `player`

## Behavior in the editor
- Partially verified (v44.00, in the editor): `ClearConversationTarget x2 with a player who has no conversation partner` → `no error, after=none`

## Example
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

EndTalk(Player:player)<transacts>:void =
    Player.ClearConversationTarget()
```
