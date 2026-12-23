# result.GetError

> Summary: Returns the error data of the specified type.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the error data of the specified type.
GetError<native_callable><public>()<computes><decides>:error_type
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeError("bad").GetError[] and MakeSuccess(5).GetError[]` → `error=bad onSuccess=fail`

## Example
```verse
Describe(R:result(int, string))<computes>:string =
    if (E := R.GetError[]) then E else "ok"
```
