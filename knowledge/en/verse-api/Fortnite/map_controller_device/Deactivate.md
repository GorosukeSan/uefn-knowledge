# map_controller_device.Deactivate

> Summary: Removes the map controller from the provided `Agent`'s map controller stack. The next highest priority active map controller will be used, or if none exists, the default behavior will be restored.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Removes the map controller from the provided `Agent`'s map controller stack.
# The next highest priority active map controller will be used, or if none exists, the default behavior will be restored.
Deactivate<public>(Agent:agent):void = external {}

# Removes the map controller from all `agent`s in the experience.
# The next highest priority active map controller will be used, or if none exists, the default behavior will be restored.
Deactivate<public>():void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
