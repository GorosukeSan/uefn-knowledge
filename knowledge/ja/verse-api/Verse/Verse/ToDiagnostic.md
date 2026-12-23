# Verse.ToDiagnostic

> 要約: 任意の値（`any`）を、診断ログにだけ出る不透明な `diagnostic` にする。中身はコードから読めない。`Print` に渡すか、`string` と `+` でつなぐと diagnostic のまま連結できる。
> 対象: UEFN v44.10 ／ 確かさ: 確認済み（一部の項目） ／ モジュール: `/Verse.org/Verse`

## 宣言
```verse
# Converts any Verse value into an opaque diagnostic message.
ToDiagnostic<native><public>(Value:any)<reads><predicts>:diagnostic
```

## 性質（宣言から）
- `<reads>`: 状態を読む（`<computes>` の関数からは呼べない）

## 実機での挙動
- 確認済み（v44.10 実機）: どんな値も渡せる。class・entity・component は本当の型名とレベルの中の場所、struct は型名とフィールド、rational は `2/3` の形で出る。digest に無い型（`replication_component` など）の名前も分かる。`array{1, 2}` と `(1, 2)` はどちらも `(1, 2)` で見分けられない（→ PlayerStandardInfo）
- 片側だけ確認（v44.00 実機）: `vector3・配列・string を ToDiagnostic して string と + で Print` → `printed`

## 例
```verse
using { /Verse.org/Verse }
LogValue(Label:string, V:any)<transacts>:void =
    Print(Label + ": " + ToDiagnostic(V))
```
