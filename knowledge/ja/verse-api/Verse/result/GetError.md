# result.GetError

> 要約: エラーの値を返す。成功の result なら失敗する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns the error data of the specified type.
GetError<native_callable><public>()<computes><decides>:error_type
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeError("bad").GetError[] と MakeSuccess(5).GetError[]` → `error=bad onSuccess=fail`

## 例
```verse
Describe(R:result(int, string))<computes>:string =
    if (E := R.GetError[]) then E else "ok"
```
