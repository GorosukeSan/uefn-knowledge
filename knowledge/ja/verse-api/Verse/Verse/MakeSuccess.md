# Verse.MakeSuccess

> 要約: 成功側の値を持つ result を作る。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
@available {MinUploadedAtFNVersion := 3800}
MakeSuccess<public>(Result:success_type where success_type:type)<computes>:result(success_type, false) = external {}
```

## 性質（宣言から）
- `<computes>`: 純粋な計算
- `@available {MinUploadedAtFNVersion := 3800}`（v38.00 以降にアップロードしたプロジェクトで使える）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `MakeSuccess(5) を result(int, probe_error) に入れて GetSuccess / GetError` → `success=5 error=fail`
