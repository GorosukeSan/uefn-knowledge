# editable_container

> Summary: An attribute for array fields that decides whether elements can be reordered in the editor. Use it for lists whose order matters.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## How to use it
Plain `@editable` already lets you add and remove elements. Use this attribute with `AllowReordering := true` for arrays whose order drives the behavior, such as patrol points or waves.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

light_step := struct<concrete>:
    @editable
    Label:string = ""

    # Seconds before the next step
    @editable
    Seconds:float = 1.0

light_sequence_component<public> := class<final_super>(component):

    # Runs from top to bottom
    @editable_container:
        AllowReordering := true
    Steps:[]light_step = array{}

    OnSimulate<override>()<suspends>:void =
        for (Step : Steps):
            Print("{Step.Label}")
            Sleep(Step.Seconds)
```

Write the code so that an empty array works too. Indexing, as in `Steps[0]`, fails when there is no element, so do it in the condition of an `if`.

Set `AllowReordering` to `false` for arrays you refer to by index elsewhere and that must not be shuffled.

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

## Related
- [editable (choosing an attribute)](../editable/README.md)
- [Holding a list as child entities](../../../uefn/02_SceneGraphDesign/ChildEntitiesAsData.md)
- [learn: array settings](https://learn.gorosuke.net/en/verse-docs/attribute/editable-container/)
