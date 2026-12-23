# persona_component.GetAISession

> Summary: The session which will process all this persona's prompts When the persona is in a voice channel, every session in that channel will automatically propagate conversation history entries to all sessions found in the channel. All and only conversation directly to or from a persona will be automatically recorded.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
# The session which will process all this persona's prompts
# When the persona is in a voice channel, every session in that channel will automatically
# propagate conversation history entries to all sessions found in the channel.
# All and only conversation directly to or from a persona will be automatically recorded.
GetAISession<native><public>()<transacts>:ai_session
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `GetAISession twice with the same persona and once with a different persona` → `sameTwice=true otherPersonaSame=false`

## Example
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Chat }
using { /Verse.org/Simulation }

Reset(Persona:persona_component)<transacts>:void =
    Persona.GetAISession().ClearHistory()
```
