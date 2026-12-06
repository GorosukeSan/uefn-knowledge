# persona_component.PromptToTalk

> Summary: Prompts the session with instructions and speaks the result to the channel parameter. Fails if the interrupt rule prevents the prompt being submitted or the persona isn't in a channel.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Conversations`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Prompts the session with instructions and speaks the result to the channel parameter.
# Fails if the interrupt rule prevents the prompt being submitted or the persona isn't in a channel.
PromptToTalk<native><public>((Instructions:message, Channel:voice_channel(member_info)) where member_info:subtype(has_voice_member_info))<transacts><decides>:void

# Prompts the session with instructions and speaks the result to the channel parameter.
# Fails if the interrupt rule prevents the prompt being submitted or the persona isn't in a channel.
# Override the interrupt rules for this prompt only.
PromptToTalk<native><public>((Instructions:message, PromptInterrupt:persona_interruption_rule, Channel:voice_channel(member_info)) where member_info:subtype(has_voice_member_info))<transacts><decides>:void
```

- Overloads: 2

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
