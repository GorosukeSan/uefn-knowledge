# voice_channel.IsMemberSpeaking

> Summary: Checks to see if a given member is speaking on the `voice_channel`. Fails if the agent is not a member of the channel, or is not currently speaking.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Chat`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4220}
# Checks to see if a given member is speaking on the `voice_channel`.
# Fails if the agent is not a member of the channel, or is not currently speaking.
IsMemberSpeaking<native><public>(Agent:agent)<decides><reads>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<reads>`: Reads the state (cannot be called from a `<computes>` function)
- `@available {MinUploadedAtFNVersion := 4220}` (usable in projects uploaded with v42.20 or later)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `When not a member / after making it a member and registering (not speaking)` → `notMember=fail add=ok member=fail`

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

Report(Channel:voice_channel(has_voice_member_info), Member:agent):void =
    if (Channel.IsMemberSpeaking[Member]):
        Print("speaking")
```
