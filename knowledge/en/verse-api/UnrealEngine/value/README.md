# value
> Summary: A value read by `Parse` in [JSON](../JSON/README.md). Decide what it should be and take it out with one of the `As…` functions.
> Applies to: UEFN v44.10 | Module: `/UnrealEngine.com/JSON`

## When to use it
A JSON value may be a number, a string, an array or an object. You cannot use the `value` itself, so call the function for the kind you expect. It fails for any other kind, so reading and checking happen together.

## How to use it
Reads an item, or uses a default if it is missing. With many items, functions like this keep the calling code short.

(type-checked, v44.10)
```verse
using { /UnrealEngine.com/JSON }

ReadFloat(Fields:[string]value, Key:string, Default:float)<transacts>:float =
    if (Number := Fields[Key].AsFloat[]):
        Number
    else:
        Default

ReadFlag(Fields:[string]value, Key:string)<transacts><decides>:void =
    Fields[Key].AsInt[] = 1
```

`AsObject` returns a `[string]value` `map` and `AsArray` returns `[]value`. Their contents are `value`s too, so continue with the same functions.

## Reading numbers
In v44.00 numbers were read like this.

| JSON value | `AsInt` | `AsFloat` |
| --- | --- | --- |
| `1` | 1 | 1.0 |
| `2.5` | 2 (fraction dropped) | 2.5 |
| `1e3` | 1000 | — |
| `"3"` | Fails | Fails |

Watch the second row. `AsInt` does not fail for a fraction; it silently drops it. For items that must be whole, read with `AsFloat` and check.

## Behavior and notes
There is no function for `true` and `false`, and `AsInt` fails for `true` (v44.00). Write `0` and `1` in the JSON and check with `AsInt[] = 1`.

`AsString` turns escapes such as `\n` and `\u3042` into ordinary characters.

`AsNull` succeeds when the value is `null`. If the item itself is missing, `Fields["name"]` fails before that.

## Declaration
```verse
value<native><public> := class:
    # Retrieve an object value or fail if value is not a json object
    AsObject<native><public>()<transacts><decides>:[string]value

    # Retrieve an array value or fail if value is not a json array
    AsArray<native><public>()<transacts><decides>:[]value

    # Retrieve an integer value or fail if value is not a json number
    AsInt<native><public>()<transacts><decides>:int

    # Retrieve a float value or fail if value is not a json number
    AsFloat<native><public>()<transacts><decides>:float

    # Retrieve an object value or fail if value is not a string
    AsString<native><public>()<transacts><decides>:string

    # Retrieve an object value or fail if value is not null
    AsNull<native><public>()<transacts><decides>:void
```

## Functions
| Function | Description |
| --- | --- |
| `AsObject` | Returns a `map` from name to value. |
| `AsArray` | Returns an array. |
| `AsInt` | Returns an integer, dropping any fraction. |
| `AsFloat` | Returns a float. Whole numbers work too. |
| `AsString` | Returns a string. |
| `AsNull` | Succeeds if it is `null`. |

## Related
- [JSON](../JSON/README.md)
- [Data-driven settings](../../../uefn/02_SceneGraphDesign/DataDrivenSettings.md)
