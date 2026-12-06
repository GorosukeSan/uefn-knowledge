# hive_stash_device.HasLinkedSpawner

> Summary: Succeeds if the device currently has a linked spawner, fails otherwise.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Succeeds if the device currently has a linked spawner, fails otherwise.
HasLinkedSpawner<public>()<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure
