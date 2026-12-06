# team_settings_and_inventory_device.RemoveTemporaryMemberFromTeam

> Summary: Removes the `agent` from its Temporary Team. Decides based on whether the `agent` was on a Temporary Team. This will return them to the team they were on before they joined a Temporary Team
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
# Removes the `agent` from its Temporary Team.
# Decides based on whether the `agent` was on a Temporary Team.
# This will return them to the team they were on before they joined a Temporary Team
RemoveTemporaryMemberFromTeam<public>(Agent:agent):void = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)
