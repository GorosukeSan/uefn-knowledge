# Verse.MakeError

> 要約: 失敗側の値を持つ result を作る。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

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
