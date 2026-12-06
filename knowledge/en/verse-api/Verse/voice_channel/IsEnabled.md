# voice_channel.IsEnabled

> Summary: Returns if any user can communicate on the channel.
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Chat`

## Declaration
```verse
# Returns if any user can communicate on the channel.
IsEnabled<override><native>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Default → Disable → Enable on a voice_channel that is not registered` → `default=on afterDisable=off afterEnable=on`
