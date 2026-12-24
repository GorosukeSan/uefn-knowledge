# ai_session

> Summary: The memory of a conversation with an AI character. You can also get answers as text without speech, or let the conversation trigger things in the game.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/Conversations`

## How to use it
Get it with `GetAISession()` on a [persona_component](../persona_component/README.md). Pass a question and a struct type to `Prompt`, and the AI fills the struct in.

This gets a hint for the player and how hard it is.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/Conversations }
using { /Verse.org/Simulation }

hint_level := enum:
    Easy
    Hard

hint_answer := struct:
    Hint:message
    Difficulty:hint_level

AskForHint(Session:ai_session, Question:message, Fallback:message)<suspends>:message =
    Result := Session.Prompt(Question, hint_answer)
    if (Answer := Result.GetSuccess[]):
        Answer.Hint
    else:
        # A fixed line for timeouts and busy servers
        Fallback
```

The AI sees the field names, so names that say what they hold, such as `Hint` and `Difficulty`, work better than `Text1`.

## Behavior and notes
### Answers are in English
The AI answers only in English. On an island in another language, take the answer as enums or numbers, like `Difficulty`, and write the displayed text yourself.

### Types you can use in an answer
Fields can be numbers, `message`, `logic`, enums, `agent`, and structs or arrays of those. `string` is not allowed.

A type that is not allowed still compiles. The call then raised a `Disallowed type` runtime error and all Verse on the island stopped (v43.12). Always receive text as `message`. The same goes for the type you give `RegisterAction`.

### Letting a conversation trigger things
Register an action with a name and description through `RegisterAction`, and your function is called when the AI picks it during the conversation. For example, it opens a door when a player asks.

```verse
Open := prompt_binding_definition{Name := OpenName, Description := OpenDescription}
Registration := Session.RegisterAction(Open, false, open_door_args, OnOpenDoor)
```

With `true` as the second argument, the AI must pick it with every answer. When you remove the NPC, unregister it with `Cancel()` on the returned `cancelable`.

### Clearing the memory
The same NPC always returns the same `ai_session`. If the next player should not inherit the last conversation, call `ClearHistory()` when the partner changes.

If several NPCs are in the same voice channel, the conversation is passed on to the `ai_session` of each. Use separate channels for NPCs that should not share what they heard.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
@export_metadata {Category := "PublishingMutators"; Key := "Conversations"; Value := ""}
# Manages AI session state: conversation history, pinned entries, and registered capabilities (tools, signals, listenables).
# History is automatically compacted by the runtime. Completed goals are summarized into history.
ai_session<native><public> := class<unique>:
    # Removes all the history events from the session.
    ClearHistory<native><public>()<transacts>:void

    @available {MinUploadedAtFNVersion := 4100}
    # Sends instructions to the model with the session's full context (personality, pinned facts, history).
    #  The response is parsed into response_type, which must be a struct containing only:
    #  numeric types, messages, booleans, enums, agents, or structs/arrays of those types.
    #  Field names and type names guide the model on how to fill out the structure.
    Prompt<native><public>((local:)Prompt:message, response_type:type)<suspends>:result(response_type, ai_error)

    @available {MinUploadedAtFNVersion := 4120}
    # Registers a fire-and-forget side-output the model can emit alongside any response, during prompts and goals.
    #  When Required is true, the model must emit this every response.
    #  Returns a cancelable that unregisters the action.
    RegisterAction<native><public>(Definition:prompt_binding_definition, Required:logic, output_type:type, Callback:type {_(:output_type):void})<transacts>:cancelable
```

## Functions
| Function | Description |
| --- | --- |
| `Prompt` | Asks a question and waits for an answer in your type. Failures come back as an [ai_error](../ai_error/README.md) |
| `RegisterAction` | Registers an action the AI can pick |
| `ClearHistory` | Clears the conversation history |

## Related
- [persona_component](../persona_component/README.md)
- [prompt_binding_definition](../prompt_binding_definition/README.md)
- [ai_error](../ai_error/README.md)
