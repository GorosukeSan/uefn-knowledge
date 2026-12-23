# editable

> Summary: editable
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/Verse.org/Simulation`

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable<public> := class<computes>(attribute):
    # The tooltip displayed in the editor.
    ToolTip<public>:message = external {}

    # The categories displayed in the editor.
    Categories<public>:[]message = external {}
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `ToolTip` | `ToolTip<public>:message = external {}` | The tooltip displayed in the editor. |
| `Categories` | `Categories<public>:[]message = external {}` | The categories displayed in the editor. |
