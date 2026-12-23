# ai_session

> Summary: Manages AI session state: conversation history, pinned entries, and registered capabilities (tools, signals, listenables). History is automatically compacted by the runtime. Completed goals are summarized into history.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/Conversations`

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

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [ClearHistory](ClearHistory.md) | Removes all the history events from the session. |
| [Prompt](Prompt.md) | Sends instructions to the model with the session's full context (personality, pinned facts, history). The response is pa |
| [RegisterAction](RegisterAction.md) | Registers a fire-and-forget side-output the model can emit alongside any response, during prompts and goals. When Requir |
