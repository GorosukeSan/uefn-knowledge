# has_voice_member_info

> Summary: Used to specify permissions and other settings for a voice_channel.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Chat`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Used to specify permissions and other settings for a voice_channel.
has_voice_member_info<native><public> := interface(member_info_interface):
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CanBroadcast` | `var CanBroadcast<public>:logic = external {}` | Determines if the participant can send voice messages to the channel. If false, the participant can still hear those who are broadcasting and see users in the s |
