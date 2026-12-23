# Verse.MakeError

> 要約: 失敗側の値を持つ `result` を作る。`GetError[]` はその値を返し、`GetSuccess[]` は必ず失敗する。型は `result(false, error_type)`。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
MakeError<public>(Result:error_type where error_type:type)<computes>:result(false, error_type) = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeError(probe_error{Code := 3}) で GetSuccess / GetError` → `success=fail error=3`
- 確認済み（v44.00 実機、GetSuccess と GetError の片方だけが成功し、値が渡したものと一致）: `MakeSuccess / MakeError の値を GetSuccess・GetError の両方で読む（片方だけ成功するか）` → `success: get=5 err=fail | error: get=fail err=bad`

## 例
```verse
Divide(A:int, B:int)<computes>:result(int, string) =
    if (Q := Quotient[A, B]) then MakeSuccess(Q)
    else MakeError("division by zero")
```
