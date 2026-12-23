# value

> 要約: 汎用の値を表す `value` クラス。
> 対象: UEFN v44.10 ／ 確かさ: digest の宣言 ／ モジュール: `/UnrealEngine.com/JSON`

## 宣言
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

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [AsObject](AsObject.md) | Retrieve an object value or fail if value is not a json object |
| [AsArray](AsArray.md) | Retrieve an array value or fail if value is not a json array |
| [AsInt](AsInt.md) | Retrieve an integer value or fail if value is not a json number |
| [AsFloat](AsFloat.md) | Retrieve a float value or fail if value is not a json number |
| [AsString](AsString.md) | Retrieve an object value or fail if value is not a string |
| [AsNull](AsNull.md) | Retrieve an object value or fail if value is not null |
