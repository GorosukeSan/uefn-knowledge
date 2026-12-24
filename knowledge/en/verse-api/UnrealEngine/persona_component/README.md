# persona_component

> Summary: NPC Persona component
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
@export_metadata {Category := "PublishingMutators"; Key := "Conversations"; Value := ""}
# NPC Persona component
persona_component<native><public> := class<final_super>(component):
    # The personality of the persona
    var<private> Personality<public>:message = external {}

    SetPersonality<native><public>(NewPersonality:message)<transacts><decides>:void

    # The session which will process all this persona's prompts
    # When the persona is in a voice channel, every session in that channel will automatically
    # propagate conversation history entries to all sessions found in the channel.
    # All and only conversation directly to or from a persona will be automatically recorded.
    GetAISession<native><public>()<transacts>:ai_session

    # The voice assigned to this persona.
    var<private> Voice<public>:voice_model = external {}

    SetVoice<native><public>(NewVoice:voice_model)<transacts><decides>:void

    # How the persona will handle overlapping prompts.
    var PromptInterruptionRule<public>:persona_interruption_rule = external {}

    # Listenable which is signaled when the player starts prompting the persona.
    StartHearEvent<native><public>:listenable(agent) = external {}

    # Listenable which is signaled when the player finishes prompting the persona.
    StopHearEvent<native><public>:listenable(agent) = external {}

    # Listenable which is signaled when the persona begins speaking (before moderation resolves).
    #  1/ The agent (if involved) that prompted the response.
    #  2/ Cancelable to stop the persona from talking.
    StartSayEvent<native><public>:listenable(tuple(?agent, cancelable)) = external {}

    # Listenable which is signaled when the spoken message is finalized (after moderation).
    #  Contains the actual message delivered — either the original or the canned replacement.
    #  1/ The agent (if involved) that prompted the response.
    #  2/ The final message that was said.
    CommitSayEvent<native><public>:listenable(tuple(?agent, message)) = external {}

    # Listenable which is signaled when the target stops talking.
    #  1/ logic that is true when interrupted
    StopSayEvent<native><public>:listenable(logic) = external {}

    # Prompts the session with instructions and speaks the result to the channel parameter.
    #  Fails if the interrupt rule prevents the prompt being submitted or the persona isn't in a channel.
    PromptToTalk<native><public>((Instructions:message, Channel:voice_channel(member_info)) where member_info:subtype(has_voice_member_info))<transacts><decides>:void

    # Prompts the session with instructions and speaks the result to the channel parameter.
    #  Fails if the interrupt rule prevents the prompt being submitted or the persona isn't in a channel.
    #  Override the interrupt rules for this prompt only.
    PromptToTalk<native><public>((Instructions:message, PromptInterrupt:persona_interruption_rule, Channel:voice_channel(member_info)) where member_info:subtype(has_voice_member_info))<transacts><decides>:void

    @available {MinUploadedAtFNVersion := 4000}
    OnReceive<override>(SceneEvent:scene_event):logic = external {}

    # Listenable which is signaled when the persona was requested to talk, either by a player or prompt and failed.
    #  Callback receives:
    #    1) The persona which had the failure
    #    2) The error
    PromptFailureEvent<native><public>:listenable(ai_error) = external {}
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
| `PromptToTalk` | Prompts the session with instructions and speaks the result to the channel parameter. Fails if the interrupt rule prevents the prompt being submitted or the persona isn't in a channel. |
| [OnReceive](OnReceive.md) |  |
