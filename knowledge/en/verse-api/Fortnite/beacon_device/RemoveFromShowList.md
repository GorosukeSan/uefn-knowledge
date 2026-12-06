# beacon_device.RemoveFromShowList

> Summary: Removes the specified `agent` from the show list. The `agent` will still see the Beacon if they meet the Team Visibility check.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Removes the specified `agent` from the show list. The `agent` will still see the Beacon if they meet the Team Visibility check.
RemoveFromShowList<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
