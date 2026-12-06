# persona_component

> Summary: NPC Persona component
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Conversations`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
@export_metadata {Category := "PublishingMutators"; Key := "Conversations"; Value := ""}
# NPC Persona component
persona_component<native><public> := class<final_super>(component):
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Personality` | `var<private> Personality<public>:message = external {}` | The personality of the persona |
| `Voice` | `var<private> Voice<public>:voice_model = external {}` | The voice assigned to this persona. |
| `PromptInterruptionRule` | `var PromptInterruptionRule<public>:persona_interruption_rule = external {}` | How the persona will handle overlapping prompts. |
| `StartHearEvent` | `StartHearEvent<native><public>:listenable(agent) = external {}` | Listenable which is signaled when the player starts prompting the persona. |
| `StopHearEvent` | `StopHearEvent<native><public>:listenable(agent) = external {}` | Listenable which is signaled when the player finishes prompting the persona. |
| `StartSayEvent` | `StartSayEvent<native><public>:listenable(tuple(?agent, cancelable)) = external {}` | Listenable which is signaled when the persona begins speaking (before moderation resolves). 1/ The agent (if involved) that prompted the response. 2/ Cancelable |
| `CommitSayEvent` | `CommitSayEvent<native><public>:listenable(tuple(?agent, message)) = external {}` | Listenable which is signaled when the spoken message is finalized (after moderation). Contains the actual message delivered — either the original or the canned |
| `StopSayEvent` | `StopSayEvent<native><public>:listenable(logic) = external {}` | Listenable which is signaled when the target stops talking. 1/ logic that is true when interrupted |
| `PromptFailureEvent` | `PromptFailureEvent<native><public>:listenable(ai_error) = external {}` | Listenable which is signaled when the persona was requested to talk, either by a player or prompt and failed. Callback receives: 1) The persona which had the fa |

## Functions
| Function | Description (digest) |
| --- | --- |
| [SetPersonality](SetPersonality.md) |  |
| [GetAISession](GetAISession.md) | The session which will process all this persona's prompts When the persona is in a voice channel, every session in that |
| [SetVoice](SetVoice.md) |  |
| [PromptToTalk](PromptToTalk.md) | Prompts the session with instructions and speaks the result to the channel parameter. Fails if the interrupt rule preven |
| [OnReceive](OnReceive.md) |  |
