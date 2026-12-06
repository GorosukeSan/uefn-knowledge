# map_layer.IsEnabled

> Summary: Succeeds if this layer is enabled. Fails if it is disabled.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/UI/Map`

## Declaration
```verse
# Succeeds if this layer is enabled. Fails if it is disabled.
IsEnabled<override><native>()<transacts><decides>:void
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions

## Behavior in the editor
(Unverified)
