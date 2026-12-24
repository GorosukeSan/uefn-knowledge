# export_metadata

> Summary: An attribute that attaches information for the editor or publishing tools to a digest declaration. You cannot use it in your own code.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Diagnostics`

## How to use it
When you see `@export_metadata {Category := …; Key := …; Value := …}` in the digest, it does not affect how you use the type. You can skip it.

The attributes that do matter are [@available](../../../verse-language/available.md), which gives the version it became usable, and [@experimental](../../../verse-language/experimental.md), which means you cannot use it in a published island.

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@attribscope_function
@attribscope_interface
export_metadata<epic_internal> := class<computes>(attribute):
    Category<public>:string

    Key<public>:string

    Value<public>:string
```

## Fields
| Field | Type | Description |
| --- | --- | --- |
| `Category` | `string` | Category of the information |
| `Key` | `string` | Name of the item |
| `Value` | `string` | The value |
