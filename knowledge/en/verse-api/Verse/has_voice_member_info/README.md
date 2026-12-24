# has_voice_member_info

> Summary: Used to specify permissions and other settings for a voice_channel.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Chat`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Used to specify permissions and other settings for a voice_channel.
has_voice_member_info<native><public> := interface(member_info_interface):
    # Determines if the participant can send voice messages to the channel.
    # If false, the participant can still hear those who are broadcasting and see users in the social overlay panel.
    var CanBroadcast<public>:logic = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `CanBroadcast` | `var CanBroadcast<public>:logic = external {}` | Determines if the participant can send voice messages to the channel. If false, the participant can still hear those who are broadcasting and see users in the s |

## Example
```verse
using { /Verse.org/Chat }
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }
using { /Verse.org/Verse }

voice_info := class(has_voice_member_info):
    var CanBroadcast<override>:logic = true

# Add as a listen-only participant
AddListener(G:agent_group(voice_info), A:agent):void =
    G.AddMember(A, voice_info{CanBroadcast := false})

# Remove the send right from someone already joined
Silence(G:agent_group(voice_info), A:agent):void =
    if (I := G.GetMemberMap()[A]):
        set I.CanBroadcast = false
```
