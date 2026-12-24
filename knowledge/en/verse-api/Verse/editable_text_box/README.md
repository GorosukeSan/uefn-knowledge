# editable_text_box

> Summary: An attribute that turns a string field into a multi-line text box. Use it for dialogue, descriptions and notes to other level editors.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Simulation`

## How to use it
Set `MultiLine` to `true` to allow line breaks, and use `MaxLength` to cap the number of characters. For a one-line name, plain `@editable` is enough.

(type-checked, v44.10)
```verse
using { /Verse.org/SceneGraph }
using { /Verse.org/Simulation }

script_lines_component<public> := class<final_super>(component):

    # One line of dialogue per row
    @editable_text_box:
        MultiLine := true
        MaxLength := 500
    Script:string = ""

    GetLines<public>()<transacts>:[]string =
        var Lines:[]string = array{}
        var Current:string = ""
        for (Character : Script):
            if (Character = '\n'):
                set Lines += array{Current}
                set Current = ""
            else:
                set Current += array{Character}
        Lines + array{Current}
```

Reading the text character by character lets you split it at line breaks, so one field can hold a short script.

For text shown to players, use `message` instead of `string` so that it can be translated.

## Declaration
```verse
@attribscope_class
@attribscope_struct
@attribscope_data
@customattribhandler
editable_text_box<public> := class<final><computes>(editable):
    # True if the editor text box should support multiple lines.
    MultiLine<public>:logic = external {}

    # The maximum length of the text.
    MaxLength<public>:int = external {}
```

## Related
- [editable (choosing an attribute)](../editable/README.md)
- [learn: text settings](https://learn.gorosuke.net/en/verse-docs/attribute/editable-text/)
