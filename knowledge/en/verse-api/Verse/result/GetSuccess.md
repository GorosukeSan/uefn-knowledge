# result.GetSuccess

> Summary: Returns the success data of the specified type.
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
# Returns the success data of the specified type.
GetSuccess<native_callable><public>()<computes><decides>:success_type
```

## Properties (from the declaration)
- Can fail (call it with `[]`, and use it in a failure context such as `if`)
- `<computes>`: pure computation
- Called from native code (many of these are meant to be overridden, for example event receivers)

## Behavior in the editor
- Partially verified (v44.00, in the editor): `MakeSuccess(5).GetSuccess[] and MakeError("bad").GetSuccess[]` → `success=5 onError=fail`

## Example
```verse
Handle(R:result(int, string))<computes>:int =
    if (V := R.GetSuccess[]) then V else -1
```
