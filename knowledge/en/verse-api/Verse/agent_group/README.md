# agent_group
> Summary: Holds a set of agents with information about each one. Chat and maps take it to decide who is included.
> Applies to: UEFN v44.10 | Module: `/Verse.org/AgentGroup`

## When to use it
[text_channel](../text_channel/README.md), [voice_channel](../voice_channel/README.md) and [map_layer](../../Fortnite/map_layer/README.md) take their audience as this type. Add a member later, and the channel or map includes them.

It also works for your own parties or guilds. Unlike a plain map such as `[agent]int`, it sends events when people join and leave. It does not manage the island teams; that is `fort_team_collection`.

## How to use it
(type-checked, v44.10)
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/Simulation }

party_member := class(member_info_interface):
    var Points:int = 0

party := class:
    Members:agent_group(party_member) = agent_group(party_member){}

    Join(Agent:agent):void =
        # Adding a member again would reset their points to 0
        if (not Members.GetMemberMap()[Agent]):
            Members.AddMember(Agent, party_member{})

    AddPoints(Agent:agent, Amount:int):void =
        if (Info := Members.GetMemberMap()[Agent]):
            set Info.Points += Amount

    GetTotal()<transacts>:int =
        var Total:int = 0
        for (Agent -> Info : Members.GetMemberMap()):
            set Total += Info.Points
        Total
```

The information per member goes into your own class that inherits `member_info_interface`. Leave it empty if you need none.

## Behavior and notes
### Adding and removing can be repeated
Calling `AddMember` for someone already in the group replaces their information; the count does not grow. `RemoveMember` succeeds even for someone who is not in it (v44.00).

To do something only for people who join for the first time, use `AddMemberEvent`, not the result. A replacement sends `MemberInfoChangeEvent` instead.

### Changing only the contents
Changing a variable inside the information, such as `set Info.Points += 1`, does not send `MemberInfoChangeEvent`. That event is for replacing the information with `AddMember`. If it should trigger a display update, replace the information or send your own event.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# An agent group is defined as a set of agents that share a common ownership. This class stores agents and specific information about each member via the member_info type provided.
agent_group<native><public>(member_info:subtype(member_info_interface)) := class<unique>(agent_group_interface(member_info)):
    @available {MinUploadedAtFNVersion := 4210}
    (/Verse.org/AgentGroup/agent_group:)AgentGroup_agent_group_Variance_Inherited<private>():tuple(member_info, member_info, member_info, member_info) = external {}

    (/Verse.org/AgentGroup/agent_group:)AgentGroup_agent_group_Variance<private>(:member_info, :member_info, :member_info, :member_info, :member_info):tuple(member_info, member_info, member_info, member_info) = external {}

    var (/Verse.org/AgentGroup/agent_group:)AgentGroup_agent_group_VarVariance<private>:?tuple(member_info) = external {}

    # Get the members of this agent group with their member info
    GetMemberMap<override><native_callable>()<reads>:[agent]member_info = external {}

    # Adds `Agent` to this agent group with `MemberInfo`, and signals `AddMemberEvent`. If `Agent` is already a member, replaces its member info with `MemberInfo` and signals `MemberInfoChangeEvent`. Returns `void` if the add or replacement is successful, or an error if it fails.
    AddMember<public>(Agent:agent, MemberInfo:member_info)<transacts>:result(void, add_member_error) = external {}

    # Attempt to remove the given agent from this agent group. This function returns a result that will either succeed or return an error.
    RemoveMember<public>(Agent:agent)<transacts>:result(void, remove_member_error) = external {}

    # Signalled whenever an agent successfully joins this agent group. Passes in the agent that joined along with their member_info.
    AddMemberEvent<override><native><final>:listenable(tuple(agent, member_info)) = external {}

    # Signalled whenever an agent successfully leaves this agent group. Passes in the agent that left along with their member_info.
    RemoveMemberEvent<override><native><final>:listenable(tuple(agent, member_info)) = external {}

    # Signalled whenever the MemberInfo class is re-instantiated for a given agent. Passes in the agent that was updated along with their new member_info.
    MemberInfoChangeEvent<override><native><final>:listenable(tuple(agent, member_info)) = external {}
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AddMemberEvent` | `listenable(tuple(agent, member_info))` | Sent with the agent and info when someone joins. |
| `RemoveMemberEvent` | `listenable(tuple(agent, member_info))` | Sent with the agent and info when someone leaves. |
| `MemberInfoChangeEvent` | `listenable(tuple(agent, member_info))` | Sent with the agent and new info when the info is replaced. |

## Functions
| Function | Description |
| --- | --- |
| `AddMember` | Adds an agent, or replaces the info of a member. |
| `RemoveMember` | Removes an agent. |
| `GetMemberMap` | Returns the members and their info as an `[agent]member_info` map. |
| `AgentGroup_agent_group_Variance`, `AgentGroup_agent_group_Variance_Inherited` | Internal to the engine. Cannot be called. |
