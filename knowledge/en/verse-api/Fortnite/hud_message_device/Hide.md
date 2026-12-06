# hud_message_device.Hide

> Summary: Hides the HUD message.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Hides the HUD message.
Hide<public>():void = external {}

@available {MinUploadedAtFNVersion := 3100}
# Hides the currently set HUD *Message* on `Agent`s screen.
# Use this when the device is setup to target specific `agent`s.
Hide<public>(Agent:agent):void = external {}
```

- Overloads: 2

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
- `@available {MinUploadedAtFNVersion := 3100}` (usable in projects uploaded with v31.00 or later)
