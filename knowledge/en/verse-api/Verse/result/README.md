# result

> Summary: Implemented by classes that provide a result for an operation, which can fail or be successful
> Applies to: UEFN v44.00 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Implemented by classes that provide a result for an operation, which can fail or be successful
result<native><public>(success_type:type, error_type:type) := interface<computes><internal>:
```

- `@available {MinUploadedAtFNVersion := 3800}` (usable in projects uploaded with v38.00 or later)

## Functions
| Function | Description (digest) |
| --- | --- |
| [Verse_result_Variance](Verse_result_Variance.md) |  |
| [GetSuccess](GetSuccess.md) | Returns the success data of the specified type. |
| [GetError](GetError.md) | Returns the error data of the specified type. |

## Behavior in the editor
- Partially verified (v44.00, in the editor): `Put MakeSuccess(3) / MakeError("e") in a variable of result(int, string) and read it` → `R1=ok 3 R2=err e`
