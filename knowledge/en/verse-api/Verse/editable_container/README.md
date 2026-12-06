# editable_container

> Summary: editable_container
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Simulation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_container<public> := class<final><computes>(editable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AllowReordering` | `AllowReordering<public>:logic = external {}` | If true, allows reordering of the container elements in the editor. |
