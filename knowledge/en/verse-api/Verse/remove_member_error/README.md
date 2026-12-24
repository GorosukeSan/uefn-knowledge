# remove_member_error

> Summary: The error `RemoveMember` returns when it could not take a member out of an `agent_group`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/AgentGroup`

You see it by checking the return value of `RemoveMember` on an [agent_group](../agent_group/README.md) with `GetError[]`. It is empty and does not say why.

It does not tell you that the agent was not a member. Calling `RemoveMember` twice for the same agent succeeded both times (v44.00), so cleanup code can call it without checking first.

To know whether someone was a member, look them up with `Members.GetMemberMap()[Agent]` before the call.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4000}
# Base class for all errors returned from agent_group.RemoveMember.
remove_member_error<native><public> := class<computes>:
```

- `@available {MinUploadedAtFNVersion := 4000}` (usable in projects uploaded with v40.00 or later)

## Related
- [agent_group](../agent_group/README.md)
