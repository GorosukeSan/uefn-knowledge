# vote_option_interface.HasAgentVoted

> Summary: Succeeds if `Agent` has voted for this option, fails if not.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Succeeds if `Agent` has voted for this option, fails if not.
HasAgentVoted<public>(Agent:agent)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
