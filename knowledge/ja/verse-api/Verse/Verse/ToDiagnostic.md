# Verse.ToDiagnostic

> 要約: 任意の値を、診断ログにだけ出る不透明な diagnostic にする（中身はコードから読めない）。
> 対象: UEFN v44.00 ／ 確かさ: 片側だけ確認（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Converts any Verse value into an opaque diagnostic message.
ToDiagnostic<native><public>(Value:any)<reads>:diagnostic
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 片側だけ確認（v44.00 実機）: `vector3・配列・string を ToDiagnostic して string と + で Print` → `printed` — ログの `VRX|B23|diag-` の行に何が出たかを見る
