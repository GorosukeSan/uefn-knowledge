# value

> 要約: 汎用の値を表す `value` クラス。
> 対象: UEFN v44.10 ／ モジュール: `/UnrealEngine.com/JSON`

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
| [AsObject](AsObject.md) | value がオブジェクトなら [string]value の map を返す。違えば失敗。 |
| [AsArray](AsArray.md) | value が配列なら []value を返す。 |
| [AsInt](AsInt.md) | value が整数なら int を返す。小数・文字列などでは失敗。 |
| [AsFloat](AsFloat.md) | value が数なら float を返す。 |
| [AsString](AsString.md) | value が文字列なら string を返す。エスケープも解釈する。 |
| [AsNull](AsNull.md) | value が null なら成功。 |
