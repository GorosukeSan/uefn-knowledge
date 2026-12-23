# editable_container

> Summary: editable_container
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Simulation`

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_container<public> := class<final><computes>(editable):
    # If true, allows reordering of the container elements in the editor.
    AllowReordering<public>:logic = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `AllowReordering` | `AllowReordering<public>:logic = external {}` | If true, allows reordering of the container elements in the editor. |
