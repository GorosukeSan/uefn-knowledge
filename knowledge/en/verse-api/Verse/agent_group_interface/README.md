# agent_group_interface

> Summary: The read-only side of an [agent_group](../agent_group/README.md): the member list and the join and leave events, without the functions that add or remove members.
> Applies to: UEFN v44.10 | Module: `/Verse.org/AgentGroup`

## When to use it
To make a roster of your own, use `agent_group`. Use `agent_group_interface` as the type of an argument or variable on the side that only reads it. That side cannot call `AddMember`, so the roster is changed in one place only.

The engine also hands you this type: `GetLocalParty()` in [Social](../../UnrealEngine/Social/README.md) returns it, and so does the `Group` field of a chat channel.

## How to use it
A component that announces who comes and goes in a roster you give it.

(type-checked, v44.10)
```verse
using { /Verse.org/AgentGroup }
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

squad_member<public> := class(member_info_interface):
    var Points<public>:int = 0

squad_announcer_component<public> := class<final_super>(component):
    var Subscriptions<private>:[]cancelable = array{}

    # Choose the group to watch. Calling it again lets go of the previous group
    Watch<public>(Squad:agent_group_interface(squad_member)):void =
        StopWatching()
        Print("Members now: {Squad.GetMemberMap().Length}")
        set Subscriptions = array:
            Squad.AddMemberEvent.Subscribe(OnJoined)
            Squad.RemoveMemberEvent.Subscribe(OnLeft)

    StopWatching<public>():void =
        for (Subscription : Subscriptions):
            Subscription.Cancel()
        set Subscriptions = array{}

    OnEndSimulation<override>():void =
        StopWatching()
        (super:)OnEndSimulation()

    OnJoined(Member:agent, Info:squad_member):void =
        Print("Someone joined")

    OnLeft(Member:agent, Info:squad_member):void =
        Print("Points of the member who left: {Info.Points}")

# The member with the most points. Fails if there is nobody
FindTopMember<public>(Squad:agent_group_interface(squad_member))<transacts><decides>:agent =
    var Top:?agent = false
    var TopPoints:int = 0
    for (Member -> Info : Squad.GetMemberMap()):
        if (not Top? or Info.Points > TopPoints):
            set Top = option{Member}
            set TopPoints = Info.Points
    Top?
```

The owner of the roster passes its `agent_group` as is, for example `Announcer.Watch(MySquad)`. `AddMemberEvent` is not sent for members who were there before `Watch`, so the sample reads `GetMemberMap()` first.

`RemoveMemberEvent` carries the info of the member who left, so their last score can be read without looking them up again.

## Behavior and notes
`GetMemberMap()` returns the list as it was when you called it. A stored copy does not follow later changes, so call it each time you need it.

The `member_info` values are class instances, the same ones the roster holds. If they have `<public>` variables, the reading side can still write `set Info.Points = 0`. Protect variables you do not want changed, for example with `var<private>`.

`MemberInfoChangeEvent` is sent when `AddMember` replaces the whole info. Changing a variable inside it sends nothing.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Interface that defines a class as providing an agent group.
agent_group_interface<native><public>(member_info:subtype(member_info_interface)) := interface<unique>:
    (/Verse.org/AgentGroup/agent_group_interface:)AgentGroup_agent_group_interface_Variance<private>():tuple(member_info, member_info, member_info, member_info) = external {}

    # Get the members of this agent group with their member info
    GetMemberMap<native_callable><public>()<reads>:[agent]member_info

    # Signalled whenever an agent successfully joins this agent group. Passes in the agent that joined along with their member_info.
    AddMemberEvent<public>:listenable(tuple(agent, member_info))

    # Signalled whenever an agent successfully leaves this agent group. Passes in the agent that left along with their member_info.
    RemoveMemberEvent<public>:listenable(tuple(agent, member_info))

    # Signalled whenever the MemberInfo class is re-instantiated for a given agent. Passes in the agent that was updated along with their new member_info.
    MemberInfoChangeEvent<public>:listenable(tuple(agent, member_info))
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `AddMemberEvent` | `listenable(tuple(agent, member_info))` | Sent when someone joins, with the agent and their info. |
| `RemoveMemberEvent` | `listenable(tuple(agent, member_info))` | Sent when someone leaves, with the agent and their info. |
| `MemberInfoChangeEvent` | `listenable(tuple(agent, member_info))` | Sent when the info is replaced, with the agent and the new info. |

## Functions
| Function | Description |
| --- | --- |
| `GetMemberMap` | Returns the current members and their info as a `[agent]member_info` map. Use `.Length` for the count and `[Agent]` to check membership. |

## Related
- [agent_group](../agent_group/README.md)
- [member_info_interface](../member_info_interface/README.md)
