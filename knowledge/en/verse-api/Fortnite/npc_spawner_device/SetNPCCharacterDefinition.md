# npc_spawner_device.SetNPCCharacterDefinition

> Summary: Set the NPC character definition to use. Fails if the character type is different from one in the current definition.
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Devices`

## Declaration
```verse
# Set the NPC character definition to use. Fails if the character type is different from one in the current definition.
SetNPCCharacterDefinition<public>(CharacterDefinition:npc_character_definition)<transacts><decides>:void = external {}
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
<!-- CHK:BEGIN -->
