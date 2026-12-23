# value

> Summary: value
> Applies to: UEFN v44.10 | Confidence: Declaration only | Module: `/UnrealEngine.com/JSON`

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
| Function | Description (digest) |
| --- | --- |
| [AsObject](AsObject.md) | Retrieve an object value or fail if value is not a json object |
| [AsArray](AsArray.md) | Retrieve an array value or fail if value is not a json array |
| [AsInt](AsInt.md) | Retrieve an integer value or fail if value is not a json number |
| [AsFloat](AsFloat.md) | Retrieve a float value or fail if value is not a json number |
| [AsString](AsString.md) | Retrieve an object value or fail if value is not a string |
| [AsNull](AsNull.md) | Retrieve an object value or fail if value is not null |
