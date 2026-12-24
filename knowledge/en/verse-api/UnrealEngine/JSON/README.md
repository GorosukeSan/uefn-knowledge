# JSON (module-level functions and values)
> Summary: The module for reading JSON text. `Parse` reads it, and you take the contents out as [value](../value/README.md)s.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/JSON`

## When to use it
It suits settings with many numbers, such as enemy stats or wave tables, that are tedious to enter one by one in the editor. Turn a spreadsheet into JSON, paste it into a single `@editable` string, and you can swap the whole set.

For a handful of settings, ordinary `@editable` fields are better because they keep types and ranges. A typo in JSON still builds, so the reading code has to check.

## How to use it
Reads a table of waves into an array of structs.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/JSON }

wave_data := struct:
    Count:int = 0
    Interval:float = 1.0

# Example of the text: {"waves":[{"count":5,"interval":1.5},{"count":8,"interval":1.0}]}
ReadWaves(Text:string)<transacts>:[]wave_data =
    if:
        Root := Parse[Text].AsObject[]
        Waves := Root["waves"].AsArray[]
    then:
        for:
            Wave : Waves
            Fields := Wave.AsObject[]
            Count := Fields["count"].AsInt[]
            Interval := Fields["interval"].AsFloat[]
        do:
            wave_data:
                Count := Count
                Interval := Interval
    else:
        array{}
```

The example skips a wave if any of its items is missing. If the whole text cannot be read it returns an empty array, so the caller can fall back to default settings when there are none.

## Behavior and notes
`Parse` fails for broken JSON and for an empty string (v44.00). It does not tell you where the mistake is, so check the text beforehand in the tool that writes it.

This module only reads. The v44.10 digest has no function that writes a value out as JSON text.

## Declaration
```verse
# Parse a JSON string returning a value with its contents
Parse<native><public>(JSONString:string)<transacts><decides>:value
```

## Functions
| Function | Description |
| --- | --- |
| `Parse` | Reads text as JSON and returns a `value`. Fails if it cannot. |

## Related
- [value](../value/README.md)
- [Data-driven settings](../../../uefn/02_SceneGraphDesign/DataDrivenSettings.md)
- [From CSV to the level](../../../uefn/05_Tooling_AIWorkflow/CsvToLevelDataPipeline.md)
