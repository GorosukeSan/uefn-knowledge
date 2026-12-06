# conversation_device.InitiateConversation

> Summary: Begins the assigned conversation with the `agent`. The conversation will not start if the device or the `agent` are otherwise incapable of having a conversation.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Begins the assigned conversation with the `agent`.
# The conversation will not start if the device or the `agent` are otherwise incapable of having a conversation.
InitiateConversation<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
