# prompt_binding_definition

> Summary: Describes a capability registered on a session. The Name and Description are provided to the AI in the prompt.
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/UnrealEngine.com/Conversations`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@available {MinUploadedAtFNVersion := 4120}
# Describes a capability registered on a session. The Name and Description are provided to the AI in the prompt.
prompt_binding_definition<native><public> := struct:
```

- `@available {MinUploadedAtFNVersion := 4120}` (usable in projects uploaded with v41.20 or later)

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `Name` | `Name<native><public>:message` | Human-readable name the AI prompt sees when deciding which capability to call. |
| `Description` | `Description<native><public>:message` | Describes when/why the AI prompt should pick this capability. |
