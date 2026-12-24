# persona_component

> Summary: The component behind an AI character that answers when spoken to: its personality, voice and way of talking.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## When to use it
You do not add it with `AddComponent`. Put the Persona Modifier on an NPC character definition and the spawned NPC has it.

The modifier sets the starting personality, voice and interruption rule. Use this component from the NPC's behavior class to change them during play, for example to suit the player or the story so far. [Talking with AI characters](../../../uefn/04_Gameplay_Platform/ConversationsAndPersonaNpc.md) covers the whole setup.

## How to use it
This turns the spawned NPC into a grumpy gatekeeper.

(type-checked, v44.10)
```verse
using { /Fortnite.com/AI }
using { /UnrealEngine.com/Conversations }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

GatekeeperText<localizes>:message = "A grumpy gatekeeper. Answers briefly. Knows the password but never tells it."

gatekeeper_behavior := class(npc_behavior):
    OnBegin<override>()<suspends>:void =
        if:
            Persona := GetEntity[].GetComponent[persona_component]
            Persona.SetPersonality[GatekeeperText]
            Persona.SetVoice[halley_voice{}]
        then:
            set Persona.PromptInterruptionRule = persona_interruption_rule.InterruptOnPromptStart
            Persona.StopSayEvent.Await()
            Print("The first answer is over")
```

The personality and the voice are set in the same `if`, so if either one fails, both are rolled back and the NPC keeps its original settings.

In the personality text, describe not only the tone but also what the character knows and what it must not say.

## Behavior and notes
Conversations left Experimental in v41.30, so islands that use them can be published. According to the official documentation, however, brand islands do not support them. Conditions can change, so check the official guidance before you publish.

### Letting players talk to it
An empty personality raises no error, and `SetPersonality[]` succeeds even with empty text (v44.00).

A personality alone is not enough. Put the player and the NPC in the same [voice_channel](../../Verse/voice_channel/README.md) and choose the partner with [SetConversationTarget](../Conversations/README.md).

### Having the NPC speak first
`PromptToTalk[instructions, channel]` tells it what to talk about. Pass instructions such as "greet the player and ask their name", not the line itself. It fails when the NPC is not in the channel, or when it is speaking and may not be interrupted.

### Getting what it said
When `StartSayEvent` arrives, the content has not been checked yet. For subtitles, use the text from `CommitSayEvent`, which comes after the check. If the answer was found unsuitable, it carries the replacement text. Passing the text to `Print` logs only `[Redacted]` and a number.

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

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Personality` | `message` | The personality text. Change it with `SetPersonality[]` |
| `Voice` | `voice_model` | The voice. Change it with `SetVoice[]` |
| `PromptInterruptionRule` | `persona_interruption_rule` | What to do when spoken to while busy |
| `StartHearEvent` | `listenable(agent)` | A player started talking to it |
| `StopHearEvent` | `listenable(agent)` | The player finished talking |
| `StartSayEvent` | `listenable(tuple(?agent, cancelable))` | It started speaking. `Cancel()` on the second value stops it |
| `CommitSayEvent` | `listenable(tuple(?agent, message))` | What it said was finalized |
| `StopSayEvent` | `listenable(logic)` | It stopped speaking. `true` if interrupted |
| `PromptFailureEvent` | `listenable(ai_error)` | It failed to answer |

## Functions
| Function | Description |
| --- | --- |
| `SetPersonality` | Sets the personality text. Can fail |
| `SetVoice` | Chooses the voice. Can fail |
| `PromptToTalk` | Has it speak from your instructions |
| `GetAISession` | Returns the [ai_session](../ai_session/README.md) that holds its memory, the same one every time for the same NPC |

## Related
- [voice_model](../voice_model/README.md)
- [ai_session](../ai_session/README.md)
- [ai_error](../ai_error/README.md)
