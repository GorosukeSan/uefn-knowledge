# ai_session

> Summary: Manages AI session state: conversation history, pinned entries, and registered capabilities (tools, signals, listenables). History is automatically compacted by the runtime. Completed goals are summarized into history.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Conversations`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
@export_metadata {Category := "PublishingMutators"; Key := "Conversations"; Value := ""}
# Manages AI session state: conversation history, pinned entries, and registered capabilities (tools, signals, listenables).
# History is automatically compacted by the runtime. Completed goals are summarized into history.
ai_session<native><public> := class<unique>:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [ClearHistory](ClearHistory.md) | Removes all the history events from the session. |
| [Prompt](Prompt.md) | Sends instructions to the model with the session's full context (personality, pinned facts, history). The response is pa |
| [RegisterAction](RegisterAction.md) | Registers a fire-and-forget side-output the model can emit alongside any response, during prompts and goals. When Requir |
