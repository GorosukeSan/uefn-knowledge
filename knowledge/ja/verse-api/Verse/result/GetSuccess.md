# result.GetSuccess

> 要約: 成功の値を返す。失敗（エラー）の result なら失敗する。
> 対象: UEFN v44.10 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Returns the success data of the specified type.
GetSuccess<native_callable><public>()<computes><decides>:success_type
```

## 性質（宣言から）
- 失敗しうる（`[]` で呼び、`if` などの失敗コンテキストで使う）
- `<computes>`: 純粋な計算
- ネイティブから呼ばれる（イベントの受け口などで、上書きして使うものが多い）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeSuccess(5).GetSuccess[] と MakeError("bad").GetSuccess[]` → `success=5 onError=fail`

## 例
```verse
Handle(R:result(int, string))<computes>:int =
    if (V := R.GetSuccess[]) then V else -1
```
