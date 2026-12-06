# skilled_interaction_device.RemoveFromQueue

> Summary: Remove `agent`(s) from the queue, has the option to remove all entries that exist for that agent or not This does not end the interaction for any agents. Returns the number of agents that were removed.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Remove `agent`(s) from the queue, has the option to remove all entries that exist for that agent or not
# This does not end the interaction for any agents.
# Returns the number of agents that were removed.
RemoveFromQueue<public>(Agents:[]agent, AllEntries:logic):int = external {}
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Notes
- The interaction does not end.
