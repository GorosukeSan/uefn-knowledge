# hud_message_device.GetDisplayTime

> Summary: Returns the time (in seconds) for which the HUD message will be displayed. `0.0` means the message is displayed persistently.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Returns the time (in seconds) for which the HUD message will be displayed. `0.0` means the message is displayed persistently.
GetDisplayTime<public>()<transacts>:float = external {}
```

## Properties (from the declaration)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
