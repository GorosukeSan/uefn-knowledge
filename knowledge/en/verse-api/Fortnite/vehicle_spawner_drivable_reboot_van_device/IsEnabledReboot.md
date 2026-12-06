# vehicle_spawner_drivable_reboot_van_device.IsEnabledReboot

> Summary: Succeeds if the device is enabled, fails if it's disabled.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Succeeds if the device is enabled, fails if it's disabled.
IsEnabledReboot<override>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
- Overriding base functions
