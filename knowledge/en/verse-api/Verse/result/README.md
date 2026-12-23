# result

> Summary: Implemented by classes that provide a result for an operation, which can fail or be successful
> Applies to: UEFN v44.10 | Confidence: Partially verified (some items) | Module: `/Verse.org/Verse`

## Declaration
```verse
@available {MinUploadedAtFNVersion := 3800}
# Implemented by classes that provide a result for an operation, which can fail or be successful
result<native><public>(success_type:type, error_type:type) := interface<computes><internal>:
    (/Verse.org/Verse/result:)Verse_result_Variance<private>():tuple(success_type, error_type) = external {}

    # Returns the success data of the specified type.
    GetSuccess<native_callable><public>()<computes><decides>:success_type

    # Returns the error data of the specified type.
    GetError<native_callable><public>()<computes><decides>:error_type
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
