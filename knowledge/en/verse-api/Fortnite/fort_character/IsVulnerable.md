# fort_character.IsVulnerable

> Summary: Succeeds if this `fort_character` can be damaged. Fails if this `fort_character` cannot be damaged.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Characters`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Succeeds if this `fort_character` can be damaged. Fails if this `fort_character` cannot be damaged.
IsVulnerable<public>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
