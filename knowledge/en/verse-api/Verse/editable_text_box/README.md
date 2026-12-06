# editable_text_box

> Summary: editable_text_box
> Applies to: UEFN v44.00 | Confidence: Declaration only | Module: `/Verse.org/Simulation`
> Not observed in the editor; based on the declaration and its description in the digest.

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_text_box<public> := class<final><computes>(editable):
```

## Fields
| Field | Declaration | Description (digest) |
| --- | --- | --- |
| `MultiLine` | `MultiLine<public>:logic = external {}` | True if the editor text box should support multiple lines. |
| `MaxLength` | `MaxLength<public>:int = external {}` | The maximum length of the text. |
