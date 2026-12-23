# fort_template_ability.OnRep_SpecHandle

> Summary: fort_template_ability.OnRep_SpecHandle
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Fortnite.com/Abilities`

## Declaration
```verse
OnRep_SpecHandle<native><public>():void
```

## Properties (from the declaration)
- No effect specifier (the default `<no_rollback>`: cannot be called in a failure context)

## Behavior in the editor
- Not tested in the editor (v44.00): an internal function for receiving replication notifications; user code is not expected to call it.

## Specification (declarations)
- `OnRep_SpecHandle` is `<native><public>():void`. Names starting with `OnRep_` follow the replication-notification naming and are not expected to be called from user code (from the name in the digest; not verified in the editor).<!-- extra -->
