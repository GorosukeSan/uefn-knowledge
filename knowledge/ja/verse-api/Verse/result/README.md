# result

> 要約: 成功か失敗の結果を表す interface。MakeSuccess / MakeError で作る。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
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

- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 関数
| 関数 | digest の説明 |
| --- | --- |
| [Verse_result_Variance](Verse_result_Variance.md) |  |
| [GetSuccess](GetSuccess.md) | Returns the success data of the specified type. |
| [GetError](GetError.md) | Returns the error data of the specified type. |

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `result(int, string) の変数に MakeSuccess(3) / MakeError("e") を入れて読む` → `R1=ok 3 R2=err e`
