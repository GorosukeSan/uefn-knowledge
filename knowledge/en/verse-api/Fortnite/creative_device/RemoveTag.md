# creative_device.RemoveTag

> Summary: Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4300}
# Removes the tag instance associated with the `tag_key`, succeeds if an instance was removed, fails otherwise.
RemoveTag<override><native><final>(Key:tag_key)<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
- `<final>`: cannot be overridden in a derived class
- `@available {MinUploadedAtFNVersion := 4300}` (usable in projects uploaded with v43.00 or later)
