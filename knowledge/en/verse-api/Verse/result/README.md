# result

> Summary: Carries either the value of a success or the reason for a failure. You write it as `result(success type, error type)`.
> Applies to: UEFN v44.10 | Module: `/Verse.org/Verse`

## When to use it
Use it when the caller needs to know why something failed. A `<decides>` function can only say that it failed, and a `logic` carries neither a reason nor a value.

| What you want to return | Suitable form |
| --- | --- |
| Only whether it worked | `<decides>` |
| A value or nothing | `?type` |
| A value or the reason it failed | `result` |

Some functions in the digest return it too, and you read it in the same way.

## How to use it
The function builds it with `MakeSuccess` or `MakeError`, and the caller takes the value with `GetSuccess[]`.

(type-checked, v44.10)
```verse
using { /Verse.org/Simulation }
using { /Verse.org/SceneGraph }
using { /Verse.org/Verse }

upgrade_error<public> := enum:
    NotEnoughCoins
    AlreadyMax

upgrade_component<public> := class<final_super>(component):
    @editable
    MaxLevel:int = 5

    var Level:int = 1
    var Coins:int = 30

    # The new level on success, the reason otherwise
    Upgrade<public>(Price:int):result(int, upgrade_error) =
        if (Level >= MaxLevel):
            MakeError(upgrade_error.AlreadyMax)
        else if (Coins < Price):
            MakeError(upgrade_error.NotEnoughCoins)
        else:
            set Coins -= Price
            set Level += 1
            MakeSuccess(Level)

    OnUpgradePressed<public>():void =
        Outcome := Upgrade(10)
        if (NewLevel := Outcome.GetSuccess[]):
            Print("level {NewLevel}")
        else if (Reason := Outcome.GetError[]):
            case (Reason):
                upgrade_error.NotEnoughCoins => Print("not enough coins")
                upgrade_error.AlreadyMax => Print("already at the highest level")
```

Exactly one of the two can be taken out. Trying `GetSuccess[]` first and reading `GetError[]` otherwise makes the code read like a sentence.

## Behavior and notes
Keep the function call outside the `if` condition. Unlike with `<decides>`, returning an error in a `result` does not restore variables the function has changed. Change them only after all checks have passed.

It is available for islands uploaded with v38.00 or later.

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

## Functions
| Function | Description |
| --- | --- |
| `GetSuccess` | Returns the success value. Fails for an error |
| `GetError` | Returns the reason. Fails for a success |

## Related
- [Returning success, failure and reasons](../../../uefn/01_VerseLanguage/OutcomeTypes.md)
