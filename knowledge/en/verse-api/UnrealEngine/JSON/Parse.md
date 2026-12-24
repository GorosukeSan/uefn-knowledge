# JSON.Parse

> Summary: Parse a JSON string returning a value with its contents
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/JSON`

## Declaration
```verse
# Parse a JSON string returning a value with its contents
Parse<native><public>(JSONString:string)<transacts><decides>:value
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- v44.00: `Parse of valid JSON / broken JSON / an empty string` → `obj=ok bad=fail empty=fail`

## Example
```verse
using { /UnrealEngine.com/JSON }
using { /Verse.org/Simulation }

Load(Text:string)<transacts>:void =
    if (Root := Parse[Text], Fields := Root.AsObject[], Name := Fields["name"].AsString[]):
        Print("name: {Name}")
    else:
        Print("Could not read the JSON")
```
