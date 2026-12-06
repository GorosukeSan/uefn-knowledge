# JSON.Parse

> Summary: Parse a JSON string returning a value with its contents
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/UnrealEngine.com/JSON`

## Declaration
```verse
# Parse a JSON string returning a value with its contents
Parse<native><public>(JSONString:string)<transacts><decides>:value
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<transacts>`: when called in a failure context, side effects are rolled back on failure

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Parse of valid JSON / broken JSON / an empty string` → `obj=ok bad=fail empty=fail`
