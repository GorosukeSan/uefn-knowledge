# vote_option_interface.CastVote

> Summary: Attempts to cast a vote for ‘Agent’ If the voting agent has votes remaining and the voting group has started a vote, the vote will be cast successfully. Fails if Agent does not have votes remaining or voting group has not started.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Attempts to cast a vote for ‘Agent’
# If the voting agent has votes remaining and the voting group has started a vote, the vote will be cast successfully.
# Fails if Agent does not have votes remaining or voting group has not started.
CastVote<public>(Agent:agent)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
