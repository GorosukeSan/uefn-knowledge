# Verse.MakeSuccess

> 要約: 成功側の値を持つ `result` を作る。`GetSuccess[]` はその値を返し、`GetError[]` は必ず失敗する。型は `result(success_type, false)`。
> 対象: UEFN v44.10 ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
MakeSuccess<public>(Result:success_type where success_type:type)<computes>:result(success_type, false) = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- v44.00: `MakeSuccess(5) を result(int, probe_error) に入れて GetSuccess / GetError` → `success=5 error=fail`
- v44.00: `MakeSuccess / MakeError の値を GetSuccess・GetError の両方で読む（片方だけ成功するか）` → `success: get=5 err=fail | error: get=fail err=bad`

## 例
```verse
ParseNumber(S:string)<computes>:result(int, string) =
    if (S = "1") then MakeSuccess(1)
    else MakeError("not a number")
```
